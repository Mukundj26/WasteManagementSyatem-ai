from PIL import Image, ImageOps
import numpy as np, onnxruntime as ort
from functools import lru_cache


@lru_cache
def encoder():
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 4
    return ort.InferenceSession(
        "encoder.onnx", sess_options=opts, providers=["CPUExecutionProvider"]
    )


def encode(images):
    batch = []
    for path in images:
        with Image.open(path) as img:
            if img.width * img.height > 18000000:
                raise ValueError("Image too large")
            x = (
                np.asarray(
                    ImageOps.exif_transpose(img).convert("RGB").resize((224, 224)),
                    dtype=np.float32,
                )
                / 255
            )
            batch.append(
                ((x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).transpose(2, 0, 1)
            )
    return encoder().run(None, {"input": np.asarray(batch, dtype=np.float32)})[0]


def classify(file):
    x = encode([file])[0]
    with np.load("head.npz") as model:
        z = model["w"] @ x + model["b"]
        p = np.exp(z - z.max())
        p /= p.sum()
        return dict(
            label=str(model["names"][p.argmax()]), score=round(float(p.max()), 3)
        )


# COCO object identities are not disposal categories. Skip people and unrelated classes.
items = {
    24: "backpack",
    26: "bag",
    39: "bottle",
    40: "wine glass",
    41: "cup",
    42: "fork",
    43: "knife",
    44: "spoon",
    45: "bowl",
    46: "banana",
    47: "apple",
    48: "sandwich",
    49: "orange",
    50: "broccoli",
    51: "carrot",
    52: "hot dog",
    53: "pizza",
    54: "donut",
    55: "cake",
    62: "TV",
    63: "laptop",
    64: "mouse",
    65: "remote",
    66: "keyboard",
    67: "phone",
    73: "book",
    75: "vase",
    76: "scissors",
    79: "toothbrush",
}


@lru_cache
def yolo():
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 3
    return ort.InferenceSession(
        "yolo.onnx", sess_options=opts, providers=["CPUExecutionProvider"]
    )


def detect(file):
    with Image.open(file) as im:
        if im.width * im.height > 18000000:
            raise ValueError("Image too large")
        im = ImageOps.exif_transpose(im).convert("RGB")
    scale = 640 / max(im.size)
    w, h = [max(1, round(a * scale)) for a in im.size]
    x, y = (640 - w) // 2, (640 - h) // 2
    frame = Image.new("RGB", (640, 640), (114, 114, 114))
    frame.paste(im.resize((w, h)), (x, y))
    input = np.ascontiguousarray(
        np.asarray(frame, dtype=np.float32).transpose(2, 0, 1)[None] / 255
    )
    session = yolo()
    result = []
    for l, t, r, b, score, c in session.run(
        None, {session.get_inputs()[0].name: input}
    )[0][0]:
        k = int(c)
        if score < 0.35 or k not in items:
            continue
        box = np.clip(
            [(l - x) / w, (t - y) / h, (r - x) / w, (b - y) / h], 0, 1
        ).tolist()
        if box[2] <= box[0] or box[3] <= box[1]:
            continue
        group = (
            "Electronics & cables"
            if 62 <= k <= 67
            else (
                "Food & fruit peels"
                if 46 <= k <= 55
                else "Check manually with campus staff."
            )
        )
        result.append(
            dict(label=items[k], score=round(float(score), 3), box=box, guide=group)
        )
    return result
