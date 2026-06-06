package com.krishiai.backend.yield;

import jakarta.validation.constraints.NotBlank;

public record YieldPredictionRequest(
        @NotBlank String crop,
        String district,
        String soilType,
        Double soilPh,
        Double nitrogenKgPerHa,
        Double phosphorusKgPerHa,
        Double potassiumKgPerHa,
        Double rainfallMm,
        Double averageTemperatureC,
        Double ndvi) {
}

