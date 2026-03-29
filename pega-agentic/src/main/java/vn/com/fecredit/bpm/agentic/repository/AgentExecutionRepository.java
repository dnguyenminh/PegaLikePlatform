package vn.com.fecredit.bpm.agentic.repository;

import vn.com.fecredit.bpm.agentic.domain.AgentExecutionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AgentExecutionRepository extends JpaRepository<AgentExecutionEntity, Long> {
}
