package com.krishiai.backend.farmer;

import java.time.Instant;
import java.util.List;

public record FarmerResponse(
        Long id,
        String name,
        String phoneNumber,
        String preferredLanguage,
        String district,
        String state,
        Double farmAreaAcres,
        String soilType,
        List<String> crops,
        Instant createdAt) {

    static FarmerResponse from(Farmer farmer) {
        return new FarmerResponse(
                farmer.getId(),
                farmer.getName(),
                farmer.getPhoneNumber(),
                farmer.getPreferredLanguage(),
                farmer.getDistrict(),
                farmer.getState(),
                farmer.getFarmAreaAcres(),
                farmer.getSoilType(),
                farmer.getCrops(),
                farmer.getCreatedAt());
    }
}

