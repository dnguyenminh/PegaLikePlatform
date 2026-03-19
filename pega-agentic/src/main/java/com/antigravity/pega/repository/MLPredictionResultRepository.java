package com.antigravity.pega.repository;

import com.antigravity.pega.domain.MLPredictionResultEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MLPredictionResultRepository extends JpaRepository<MLPredictionResultEntity, Long> {
    List<MLPredictionResultEntity> findByCaseId(String caseId);
}
