from app.schemas import YieldPredictionRequest, YieldPredictionResponse


BASE_YIELD_BY_CROP = {
    "wheat": 18.0,
    "rice": 22.0,
    "paddy": 22.0,
    "cotton": 8.0,
    "soybean": 10.0,
    "tomato": 95.0,
    "onion": 70.0,
}


def predict_yield(request: YieldPredictionRequest) -> YieldPredictionResponse:
    base = BASE_YIELD_BY_CROP.get(request.crop.lower(), 14.0)
    score = base
    limiting_factors = []
    recommendations = []

    if request.soil_ph is not None and not 6.0 <= request.soil_ph <= 7.8:
        score *= 0.88
        limiting_factors.append("soil pH outside preferred range")
        recommendations.append("Plan lime or gypsum correction based on local soil test advice.")

    if request.nitrogen_kg_per_ha is not None and request.nitrogen_kg_per_ha < 180:
        score *= 0.9
        limiting_factors.append("low nitrogen")
        recommendations.append("Use split nitrogen application instead of one heavy dose.")

    if request.ndvi is not None and request.ndvi < 0.45:
        score *= 0.82
        limiting_factors.append("low vegetation index")
        recommendations.append("Scout the field for water stress, pest patches, or nutrient deficiency.")

    if request.rainfall_mm is not None and request.rainfall_mm < 350:
        score *= 0.86
        limiting_factors.append("rainfall deficit")
        recommendations.append("Prioritize irrigation during flowering and grain filling stages.")

    if not limiting_factors:
        recommendations.append("Current indicators are healthy. Keep monitoring weather and crop stage weekly.")

    risk = "high" if score < base * 0.75 else "medium" if score < base * 0.9 else "low"

    return YieldPredictionResponse(
        crop=request.crop,
        predictedQuintalsPerAcre=round(score, 2),
        riskLevel=risk,
        limitingFactors=limiting_factors,
        recommendations=recommendations,
    )

