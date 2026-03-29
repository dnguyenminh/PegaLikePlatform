package vn.com.fecredit.bpm.agentic.repository;

import vn.com.fecredit.bpm.agentic.domain.AgentTraceEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AgentTraceRepository extends JpaRepository<AgentTraceEntity, Long> {
    List<AgentTraceEntity> findByExecutionIdOrderByTimestampAsc(Long executionId);
}
