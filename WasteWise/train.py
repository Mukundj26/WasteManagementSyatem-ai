"""Run from project root with encoder.onnx present. Pass the dataset-resized directory."""

from vision import encode
from pathlib import Path
import sys, json, hashlib
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, confusion_matrix

files = list(
    {
        hashlib.sha256(p.read_bytes()).digest(): p
        for p in sorted(Path(sys.argv[1]).glob("*/*.jpg"))
        if not p.name.startswith(".")
    }.values()
)
y = np.array([p.parent.name for p in files])
features = []
for i in range(0, len(files), 24):
    features.append(encode(files[i : i + 24]))
    if i % 240 == 0:
        print(i, flush=True)
x = np.vstack(features)
a, t = train_test_split(np.arange(len(y)), test_size=0.15, random_state=42, stratify=y)
a, v = train_test_split(a, test_size=0.15 / 0.85, random_state=42, stratify=y[a])
models = [
    LogisticRegression(C=c, max_iter=1200).fit(x[a], y[a]) for c in [0.01, 0.1, 1]
]
best = max(models, key=lambda m: m.score(x[v], y[v]))
pred = best.predict(x[t])
stats = dict(
    training=len(a),
    validation=len(v),
    test=len(t),
    C=best.C,
    validation_accuracy=best.score(x[v], y[v]),
    report=classification_report(y[t], pred, output_dict=True),
    matrix=confusion_matrix(y[t], pred).tolist(),
    labels=best.classes_.tolist(),
)
print(stats)
Path("metrics.json").write_text(json.dumps(stats, indent=2))
np.savez("head.npz", w=best.coef_, b=best.intercept_, names=best.classes_)
