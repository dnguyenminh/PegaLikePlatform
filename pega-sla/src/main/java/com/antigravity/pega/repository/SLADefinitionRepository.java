package com.antigravity.pega.repository;

import com.antigravity.pega.domain.sla.SLADefinitionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SLADefinitionRepository extends JpaRepository<SLADefinitionEntity, Long> {
    Optional<SLADefinitionEntity> findByName(String name);
    java.util.List<SLADefinitionEntity> findByCaseTypeName(String caseTypeName);
}
