from statistics import mean

from app.schemas import MarketForecastRequest, MarketForecastResponse


def forecast_price(request: MarketForecastRequest) -> MarketForecastResponse:
    prices = [price for price in request.recent_prices if price > 0]
    current = prices[-1] if prices else 22.0

    if len(prices) >= 4:
        recent_avg = mean(prices[-3:])
        older_avg = mean(prices[:-3])
        trend_pct = ((recent_avg - older_avg) / older_avg) * 100 if older_avg else 0
    else:
        trend_pct = 0

    seven_day = current * (1 + trend_pct / 100 * 0.35)
    thirty_day = current * (1 + trend_pct / 100 * 0.9)
    change_pct = ((seven_day - current) / current) * 100 if current else 0
    spread = max(current * 0.12, 2.0)

    if change_pct <= -8:
        recommendation = "Price weakness likely. Consider selling early or storing only grade-A stock."
    elif change_pct >= 8:
        recommendation = "Price momentum is positive. Consider staggered selling after checking storage risk."
    else:
        recommendation = "Prices look stable. Prefer staggered selling and compare nearby mandis."

    return MarketForecastResponse(
        commodity=request.commodity,
        mandi=request.mandi,
        currentPricePerKg=round(current, 2),
        sevenDayForecastPerKg=round(seven_day, 2),
        thirtyDayForecastPerKg=round(thirty_day, 2),
        priceChangePct=round(change_pct, 2),
        lowerBoundPerKg=round(seven_day - spread, 2),
        upperBoundPerKg=round(seven_day + spread, 2),
        recommendation=recommendation,
    )

