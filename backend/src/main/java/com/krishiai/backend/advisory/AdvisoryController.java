package com.krishiai.backend.advisory;

import com.krishiai.backend.ml.MlClient;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/advisory")
public class AdvisoryController {

    private final MlClient mlClient;

    public AdvisoryController(MlClient mlClient) {
        this.mlClient = mlClient;
    }

    @PostMapping("/chat")
    ChatResponse chat(@Valid @RequestBody ChatRequest request) {
        return mlClient.chat(request);
    }
}

