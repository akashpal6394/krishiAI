package com.krishiai.backend.ml;

import com.krishiai.backend.advisory.ChatRequest;
import com.krishiai.backend.advisory.ChatResponse;
import com.krishiai.backend.market.MarketForecastRequest;
import com.krishiai.backend.market.MarketForecastResponse;
import com.krishiai.backend.yield.YieldPredictionRequest;
import com.krishiai.backend.yield.YieldPredictionResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class MlClient {

    private final RestClient mlRestClient;

    public MlClient(RestClient mlRestClient) {
        this.mlRestClient = mlRestClient;
    }

    public ChatResponse chat(ChatRequest request) {
        return mlRestClient.post()
                .uri("/chat")
                .body(request)
                .retrieve()
                .body(ChatResponse.class);
    }

    public MarketForecastResponse forecast(MarketForecastRequest request) {
        return mlRestClient.post()
                .uri("/market-price")
                .body(request)
                .retrieve()
                .body(MarketForecastResponse.class);
    }

    public YieldPredictionResponse predictYield(YieldPredictionRequest request) {
        return mlRestClient.post()
                .uri("/yield")
                .body(request)
                .retrieve()
                .body(YieldPredictionResponse.class);
    }
}

