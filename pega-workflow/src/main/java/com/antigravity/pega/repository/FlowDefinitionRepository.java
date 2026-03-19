package com.antigravity.pega.repository;

import com.antigravity.pega.domain.workflow.FlowDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FlowDefinitionRepository extends JpaRepository<FlowDefinition, Long> {
    Optional<FlowDefinition> findByName(String name);
    List<FlowDefinition> findByAppliesTo(String appliesTo);
    List<FlowDefinition> findByAppName(String appName);
}