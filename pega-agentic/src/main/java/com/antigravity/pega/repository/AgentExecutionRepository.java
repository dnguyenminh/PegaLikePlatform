package com.antigravity.pega.repository;

import com.antigravity.pega.domain.AgentExecutionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AgentExecutionRepository extends JpaRepository<AgentExecutionEntity, Long> {
}
