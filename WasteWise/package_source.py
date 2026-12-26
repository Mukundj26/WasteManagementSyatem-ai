"""Allow-listed rebuild of downloadable project source. Never include credentials."""

from pathlib import Path
import zipfile

files = """Caddyfile Dockerfile DEPLOYMENT.md HARDWARE.md README.md IMPLEMENTATION_PLAN.md PROJECT_STATUS.md ONNX-LICENSE.txt TrashNet-LICENSE.txt YOLO-LICENSE.txt .dockerignore .env.example .env.production.example .gitignore Enable-EcoBot.cmd Start-WasteWise.cmd setup.ps1 compose.production.yaml compose.yaml main.py train.py configure.py vision.py operations.py test_system.py test_advanced.py integrations.py package_source.py extract.py metrics.json requirements-train.txt requirements.txt Validation.ipynb frontend/app/advanced.tsx frontend/app/languages.ts frontend/app/layout.tsx frontend/app/page.tsx frontend/app/style.css frontend/package-lock.json frontend/package.json frontend/tsconfig.json frontend/next-env.d.ts frontend/next.config.mjs firmware/platformio.ini firmware/WasteBin/example.h firmware/WasteBin/WasteBin.ino""".split()
with zipfile.ZipFile("source.zip", "w", zipfile.ZIP_DEFLATED) as bundle:
    for name in files:
        assert not Path(name).is_symlink()
        bundle.write(name)
    bundle.writestr(
        "SOURCE-NOTES.txt",
        "Source distribution. For a runnable copy include the matching model files from /weights.zip and rebuild frontend/out with npm ci and npm run build. Build this source archive with python package_source.py before running Docker. See README.md for model provenance.",
    )
with zipfile.ZipFile("weights.zip", "w", zipfile.ZIP_DEFLATED) as bundle:
    for name in [
        "encoder.onnx",
        "head.npz",
        "yolo.onnx",
        "YOLO-LICENSE.txt",
        "TrashNet-LICENSE.txt",
        "ONNX-LICENSE.txt",
    ]:
        bundle.write(name)
