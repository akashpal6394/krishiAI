package com.krishiai.backend.advisory;

import java.util.List;

public record ChatResponse(
        String answer,
        String language,
        Double confidence,
        List<String> sources,
        boolean escalateToExpert) {
}

