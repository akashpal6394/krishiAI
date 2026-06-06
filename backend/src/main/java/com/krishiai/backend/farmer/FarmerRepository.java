package com.krishiai.backend.farmer;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FarmerRepository extends JpaRepository<Farmer, Long> {

    Optional<Farmer> findByPhoneNumber(String phoneNumber);
}

