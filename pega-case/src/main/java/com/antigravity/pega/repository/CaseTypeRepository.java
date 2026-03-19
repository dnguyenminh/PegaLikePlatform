package com.antigravity.pega.repository;

import com.antigravity.pega.domain.casemanagement.CaseType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;

@Repository
public interface CaseTypeRepository extends JpaRepository<CaseType, Long> {
    Optional<CaseType> findByName(String name);
    List<CaseType> findByAppName(String appName);
    List<CaseType> findByRulesetName(String rulesetName);
    List<CaseType> findByStatus(String status);
}