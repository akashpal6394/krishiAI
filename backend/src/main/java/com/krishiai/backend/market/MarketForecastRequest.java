package com.krishiai.backend.market;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

public record MarketForecastRequest(
        @NotBlank String commodity,
        @NotBlank String mandi,
        @NotBlank String state,
        List<Double> recentPrices) {
}

