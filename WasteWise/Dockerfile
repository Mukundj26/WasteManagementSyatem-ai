FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt && mkdir data && chown 10001:10001 data
COPY *.py *.onnx *.npz metrics.json weights.zip source.zip ./
COPY frontend/out ./frontend/out
USER 10001:10001
CMD ["python","-m","uvicorn","main:app","--host","0.0.0.0","--port","8000"]
