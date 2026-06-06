from fastapi import UploadFile

from app.schemas import DiseaseResponse


async def detect_disease(file: UploadFile, crop: str | None) -> DiseaseResponse:
    await file.read()
    return DiseaseResponse(
        crop=crop,
        disease="unknown",
        confidence=0.42,
        treatment="Upload a clear leaf image in daylight and consult the local KVK before spraying.",
        escalateToExpert=True,
    )

