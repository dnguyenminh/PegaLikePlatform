package com.antigravity.pega.repository;

import com.antigravity.pega.domain.AgentTraceEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AgentTraceRepository extends JpaRepository<AgentTraceEntity, Long> {
    List<AgentTraceEntity> findByExecutionIdOrderByTimestampAsc(Long executionId);
}
