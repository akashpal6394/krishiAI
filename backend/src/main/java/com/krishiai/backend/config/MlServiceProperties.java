package com.krishiai.backend.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "krishiai")
public record MlServiceProperties(String mlServiceUrl) {
}

