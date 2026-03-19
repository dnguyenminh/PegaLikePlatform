package com.antigravity.pega.repository;

import com.antigravity.pega.domain.ReportDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ReportRepository extends JpaRepository<ReportDefinition, Long> {
    Optional<ReportDefinition> findByName(String name);
}
