package com.krishiai.backend.farmer;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/farmers")
public class FarmerController {

    private final FarmerRepository farmerRepository;

    public FarmerController(FarmerRepository farmerRepository) {
        this.farmerRepository = farmerRepository;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    FarmerResponse create(@Valid @RequestBody CreateFarmerRequest request) {
        farmerRepository.findByPhoneNumber(request.phoneNumber()).ifPresent(existing -> {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Farmer already exists for phone number");
        });

        Farmer farmer = new Farmer(
                request.name(),
                request.phoneNumber(),
                request.preferredLanguage(),
                request.district(),
                request.state(),
                request.farmAreaAcres(),
                request.soilType(),
                request.crops());

        return FarmerResponse.from(farmerRepository.save(farmer));
    }

    @GetMapping("/{id}")
    FarmerResponse findById(@PathVariable Long id) {
        Farmer farmer = farmerRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Farmer not found"));
        return FarmerResponse.from(farmer);
    }

    @GetMapping
    List<FarmerResponse> list() {
        return farmerRepository.findAll().stream()
                .map(FarmerResponse::from)
                .toList();
    }
}

