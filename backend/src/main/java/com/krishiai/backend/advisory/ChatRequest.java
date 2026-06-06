package com.krishiai.backend.advisory;

import jakarta.validation.constraints.NotBlank;

public record ChatRequest(
        Long farmerId,
        @NotBlank String message,
        @NotBlank String language,
        String crop,
        String district,
        String state) {
}

