package com.krishiai.backend.yield;

import java.util.List;

public record YieldPredictionResponse(
        String crop,
        Double predictedQuintalsPerAcre,
        String riskLevel,
        List<String> limitingFactors,
        List<String> recommendations) {
}

