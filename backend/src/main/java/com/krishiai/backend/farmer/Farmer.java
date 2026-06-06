package com.krishiai.backend.farmer;

import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Farmer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String name;

    @NotBlank
    private String phoneNumber;

    @NotBlank
    private String preferredLanguage;

    private String district;
    private String state;
    private Double farmAreaAcres;
    private String soilType;
    private Instant createdAt = Instant.now();

    @ElementCollection
    private List<String> crops = new ArrayList<>();

    protected Farmer() {
    }

    public Farmer(String name, String phoneNumber, String preferredLanguage, String district, String state,
            Double farmAreaAcres, String soilType, List<String> crops) {
        this.name = name;
        this.phoneNumber = phoneNumber;
        this.preferredLanguage = preferredLanguage;
        this.district = district;
        this.state = state;
        this.farmAreaAcres = farmAreaAcres;
        this.soilType = soilType;
        this.crops = crops == null ? new ArrayList<>() : new ArrayList<>(crops);
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getPreferredLanguage() {
        return preferredLanguage;
    }

    public String getDistrict() {
        return district;
    }

    public String getState() {
        return state;
    }

    public Double getFarmAreaAcres() {
        return farmAreaAcres;
    }

    public String getSoilType() {
        return soilType;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public List<String> getCrops() {
        return crops;
    }
}

