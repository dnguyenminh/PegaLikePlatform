package vn.com.fecredit.bpm.agentic.repository;

import vn.com.fecredit.bpm.agentic.domain.AgentToolEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AgentToolRepository extends JpaRepository<AgentToolEntity, Long> {
}
