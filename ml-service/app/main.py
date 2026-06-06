from datetime import datetime, timezone

from fastapi import FastAPI, UploadFile

from app.schemas import (
    ChatRequest,
    ChatResponse,
    DiseaseResponse,
    MarketForecastRequest,
    MarketForecastResponse,
    TranscriptionResponse,
    YieldPredictionRequest,
    YieldPredictionResponse,
)
from app.services.advisory import build_advisory
from app.services.disease import detect_disease
from app.services.market import forecast_price
from app.services.transcription import transcribe_audio
from app.services.yield_prediction import predict_yield

app = FastAPI(title="KrishiAI ML Service", version="0.1.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {
        "status": "ok",
        "service": "krishiai-ml-service",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    return build_advisory(request)


@app.post("/market-price", response_model=MarketForecastResponse)
def market_price(request: MarketForecastRequest) -> MarketForecastResponse:
    return forecast_price(request)


@app.post("/yield", response_model=YieldPredictionResponse)
def yield_prediction(request: YieldPredictionRequest) -> YieldPredictionResponse:
    return predict_yield(request)


@app.post("/transcribe", response_model=TranscriptionResponse)
async def transcribe(file: UploadFile, language: str = "hi") -> TranscriptionResponse:
    return await transcribe_audio(file, language)


@app.post("/disease", response_model=DiseaseResponse)
async def disease(file: UploadFile, crop: str | None = None) -> DiseaseResponse:
    return await detect_disease(file, crop)

