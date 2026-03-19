package com.antigravity.pega.repository;

import com.antigravity.pega.domain.rules.DecisionTreeDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DecisionTreeRepository extends JpaRepository<DecisionTreeDefinition, Long> {

    List<DecisionTreeDefinition> findByClassName(String className);

    Optional<DecisionTreeDefinition> findByNameAndClassName(String name, String className);

    List<DecisionTreeDefinition> findByRulesetName(String rulesetName);
}