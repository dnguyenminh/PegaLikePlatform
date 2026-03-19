package com.antigravity.pega.repository;

import com.antigravity.pega.domain.sla.SLAInstanceEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository cho SLA Instance — truy vấn theo caseId và status.
 */
@Repository
public interface SLAInstanceRepository extends JpaRepository<SLAInstanceEntity, Long> {

    List<SLAInstanceEntity> findByCaseId(String caseId);

    List<SLAInstanceEntity> findByStatus(String status);

    List<SLAInstanceEntity> findByCaseIdAndStatus(String caseId, String status);
}
