from app.schemas import ChatRequest, ChatResponse


def build_advisory(request: ChatRequest) -> ChatResponse:
    message = request.message.lower()
    crop = request.crop or "your crop"
    location = ", ".join(part for part in [request.district, request.state] if part)

    recommendations = []
    confidence = 0.72

    if any(term in message for term in ["yellow", "leaf", "disease", "spot", "wilting"]):
        recommendations.append(
            f"Inspect {crop} leaves in the morning and upload a clear close-up photo for disease triage."
        )
        recommendations.append("Avoid spraying before diagnosis unless pest pressure is visible.")
        confidence = 0.68
    elif any(term in message for term in ["price", "sell", "mandi", "market"]):
        recommendations.append(
            f"Check the 7-day mandi forecast for {crop} before selling the full stock."
        )
        recommendations.append("If storage quality is good, split sales across two market days to reduce price risk.")
        confidence = 0.76
    elif any(term in message for term in ["fertilizer", "nitrogen", "npk", "soil"]):
        recommendations.append("Run a soil test before the next fertilizer cycle and compare NPK against crop stage.")
        recommendations.append("Apply nitrogen in split doses where irrigation is available.")
        confidence = 0.74
    else:
        recommendations.append(f"Share crop stage, last irrigation date, and recent weather for a sharper {crop} advisory.")
        recommendations.append("For urgent crop stress, upload a plant photo and mention affected area.")
        confidence = 0.55

    if location:
        recommendations.append(f"Use local KVK guidance for {location} before applying chemical treatment.")

    return ChatResponse(
        answer=" ".join(recommendations),
        language=request.language,
        confidence=confidence,
        sources=["ICAR general crop advisory", "KVK field advisory template"],
        escalateToExpert=confidence < 0.6,
    )

