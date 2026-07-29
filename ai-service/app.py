from fastapi import FastAPI, UploadFile, File
import easyocr
import cv2
import shutil
import os
import re

app = FastAPI(title="Smart Parking AI")

reader = easyocr.Reader(['en'])

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.post("/detect")
async def detect(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    image = cv2.imread(file_path)

    result = reader.readtext(image)

    text = ""

    confidence = 0

    for r in result:
        text += r[1]
        confidence = max(confidence, r[2])

    plate = re.sub(r'[^A-Za-z0-9]', '', text).upper()

    return {
        "success": True,
        "data": {
            "plateNumber": plate,
            "confidence": round(confidence,2),
            "vehicleType":"CAR"
        }
    }