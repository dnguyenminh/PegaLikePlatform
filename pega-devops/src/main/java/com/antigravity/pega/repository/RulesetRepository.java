package com.antigravity.pega.repository;

import com.antigravity.pega.domain.RulesetEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface RulesetRepository extends JpaRepository<RulesetEntity, Long> {
    Optional<RulesetEntity> findByName(String name);
}
