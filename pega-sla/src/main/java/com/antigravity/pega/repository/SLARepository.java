package com.antigravity.pega.repository;

import com.antigravity.pega.domain.sla.SLADefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SLARepository extends JpaRepository<SLADefinition, Long> {
    Optional<SLADefinition> findByName(String name);
    List<SLADefinition> findBySlaType(String slaType);
}