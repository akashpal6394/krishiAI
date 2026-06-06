package com.krishiai.backend.market;

public record MarketForecastResponse(
        String commodity,
        String mandi,
        Double currentPricePerKg,
        Double sevenDayForecastPerKg,
        Double thirtyDayForecastPerKg,
        Double priceChangePct,
        Double lowerBoundPerKg,
        Double upperBoundPerKg,
        String recommendation) {
}

