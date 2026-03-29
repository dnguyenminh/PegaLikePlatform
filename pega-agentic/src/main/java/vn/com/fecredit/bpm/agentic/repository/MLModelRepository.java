package vn.com.fecredit.bpm.agentic.repository;

import vn.com.fecredit.bpm.agentic.domain.MLModelEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MLModelRepository extends JpaRepository<MLModelEntity, Long> {
}
