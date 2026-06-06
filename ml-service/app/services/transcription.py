from fastapi import UploadFile

from app.schemas import TranscriptionResponse


async def transcribe_audio(file: UploadFile, language: str) -> TranscriptionResponse:
    await file.read()
    return TranscriptionResponse(
        text="Transcription placeholder: connect Bhashini, IndicWhisper, or another ASR provider here.",
        language=language,
        confidence=0.5,
    )

