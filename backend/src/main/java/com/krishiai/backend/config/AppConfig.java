package com.krishiai.backend.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
@EnableConfigurationProperties(MlServiceProperties.class)
public class AppConfig {

    @Bean
    RestClient mlRestClient(MlServiceProperties properties) {
        return RestClient.builder()
                .baseUrl(properties.mlServiceUrl())
                .build();
    }
}

