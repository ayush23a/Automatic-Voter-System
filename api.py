from fastapi import FastAPI, File, UploadFile
import subprocess

app = FastAPI()

# API for Iris Scan Verification
@app.post("/verify-iris/")
async def verify_iris(file: UploadFile = File(...)):
    try:
        # Run iris ML model using subprocess
        result = subprocess.run(["python", "faceScan.py", file.filename], capture_output=True, text=True)
        return {"status": "success", "result": result.stdout}
    except Exception as e:
        return {"status": "error", "message": str(e)}

# API for Face Scan Verification
@app.post("/verify-face/")
async def verify_face(file: UploadFile = File(...)):
    try:
        result = subprocess.run(["python", "videocap.py", file.filename], capture_output=True, text=True)
        return {"status": "success", "result": result.stdout}
    except Exception as e:
        return {"status": "error", "message": str(e)}

# API for Fingerprint Verification
@app.post("/verify-fingerprint/")
async def verify_fingerprint(file: UploadFile = File(...)):
    try:
        result = subprocess.run(["python", "finger-print-verifi_final.ipynb", file.filename], capture_output=True, text=True)
        return {"status": "success", "result": result.stdout}
    except Exception as e:
        return {"status": "error", "message": str(e)}