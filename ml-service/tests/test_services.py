from app.schemas import MarketForecastRequest, YieldPredictionRequest
from app.services.market import forecast_price
from app.services.yield_prediction import predict_yield


def test_market_forecast_uses_recent_trend():
    response = forecast_price(
        MarketForecastRequest(
            commodity="tomato",
            mandi="Pune",
            state="Maharashtra",
            recentPrices=[20, 21, 23, 25, 27],
        )
    )

    assert response.current_price_per_kg == 27
    assert response.seven_day_forecast_per_kg > response.current_price_per_kg


def test_yield_prediction_flags_low_ndvi():
    response = predict_yield(
        YieldPredictionRequest(crop="wheat", soilPh=6.8, nitrogenKgPerHa=160, ndvi=0.35)
    )

    assert response.risk_level in {"medium", "high"}
    assert "low vegetation index" in response.limiting_factors

