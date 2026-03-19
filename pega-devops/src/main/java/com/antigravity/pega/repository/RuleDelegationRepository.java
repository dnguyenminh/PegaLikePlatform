package com.antigravity.pega.repository;

import com.antigravity.pega.domain.RuleDelegationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RuleDelegationRepository extends JpaRepository<RuleDelegationEntity, Long> {
    List<RuleDelegationEntity> findByOperatorId(String operatorId);
}
