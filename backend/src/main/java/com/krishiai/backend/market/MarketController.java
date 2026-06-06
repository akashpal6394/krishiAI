package com.krishiai.backend.market;

import com.krishiai.backend.ml.MlClient;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/market")
public class MarketController {

    private final MlClient mlClient;

    public MarketController(MlClient mlClient) {
        this.mlClient = mlClient;
    }

    @PostMapping("/forecast")
    MarketForecastResponse forecast(@Valid @RequestBody MarketForecastRequest request) {
        return mlClient.forecast(request);
    }
}

