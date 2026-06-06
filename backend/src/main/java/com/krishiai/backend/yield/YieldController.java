package com.krishiai.backend.yield;

import com.krishiai.backend.ml.MlClient;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/yield")
public class YieldController {

    private final MlClient mlClient;

    public YieldController(MlClient mlClient) {
        this.mlClient = mlClient;
    }

    @PostMapping("/predict")
    YieldPredictionResponse predict(@Valid @RequestBody YieldPredictionRequest request) {
        return mlClient.predictYield(request);
    }
}

