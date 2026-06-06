from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    farmer_id: int | None = Field(default=None, alias="farmerId")
    message: str
    language: str
    crop: str | None = None
    district: str | None = None
    state: str | None = None

    model_config = {"populate_by_name": True}


class ChatResponse(BaseModel):
    answer: str
    language: str
    confidence: float
    sources: list[str]
    escalate_to_expert: bool = Field(alias="escalateToExpert")

    model_config = {"populate_by_name": True}


class MarketForecastRequest(BaseModel):
    commodity: str
    mandi: str
    state: str
    recent_prices: list[float] = Field(default_factory=list, alias="recentPrices")

    model_config = {"populate_by_name": True}


class MarketForecastResponse(BaseModel):
    commodity: str
    mandi: str
    current_price_per_kg: float = Field(alias="currentPricePerKg")
    seven_day_forecast_per_kg: float = Field(alias="sevenDayForecastPerKg")
    thirty_day_forecast_per_kg: float = Field(alias="thirtyDayForecastPerKg")
    price_change_pct: float = Field(alias="priceChangePct")
    lower_bound_per_kg: float = Field(alias="lowerBoundPerKg")
    upper_bound_per_kg: float = Field(alias="upperBoundPerKg")
    recommendation: str

    model_config = {"populate_by_name": True}


class YieldPredictionRequest(BaseModel):
    crop: str
    district: str | None = None
    soil_type: str | None = Field(default=None, alias="soilType")
    soil_ph: float | None = Field(default=None, alias="soilPh")
    nitrogen_kg_per_ha: float | None = Field(default=None, alias="nitrogenKgPerHa")
    phosphorus_kg_per_ha: float | None = Field(default=None, alias="phosphorusKgPerHa")
    potassium_kg_per_ha: float | None = Field(default=None, alias="potassiumKgPerHa")
    rainfall_mm: float | None = Field(default=None, alias="rainfallMm")
    average_temperature_c: float | None = Field(default=None, alias="averageTemperatureC")
    ndvi: float | None = None

    model_config = {"populate_by_name": True}


class YieldPredictionResponse(BaseModel):
    crop: str
    predicted_quintals_per_acre: float = Field(alias="predictedQuintalsPerAcre")
    risk_level: str = Field(alias="riskLevel")
    limiting_factors: list[str] = Field(alias="limitingFactors")
    recommendations: list[str]

    model_config = {"populate_by_name": True}


class TranscriptionResponse(BaseModel):
    text: str
    language: str
    confidence: float


class DiseaseResponse(BaseModel):
    crop: str | None
    disease: str
    confidence: float
    treatment: str
    escalate_to_expert: bool = Field(alias="escalateToExpert")

    model_config = {"populate_by_name": True}

