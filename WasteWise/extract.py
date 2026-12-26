import onnx, sys

onnx.utils.extract_model(
    sys.argv[1], "encoder.onnx", ["input"], ["472"], check_model=False
)
m = onnx.load("encoder.onnx")
m.graph.output[0].CopyFrom(
    onnx.helper.make_tensor_value_info("472", onnx.TensorProto.FLOAT, ["batch", 1280])
)
onnx.checker.check_model(m)
onnx.save(m, "encoder.onnx")
