package com.krishiai.backend.farmer;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

public record CreateFarmerRequest(
        @NotBlank String name,
        @NotBlank String phoneNumber,
        @NotBlank String preferredLanguage,
        String district,
        String state,
        Double farmAreaAcres,
        String soilType,
        List<String> crops) {
}

