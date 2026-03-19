package com.antigravity.pega.repository;

import com.antigravity.pega.domain.ApplicationDefinitionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ApplicationDefinitionRepository extends JpaRepository<ApplicationDefinitionEntity, Long> {
    Optional<ApplicationDefinitionEntity> findByName(String name);
}
