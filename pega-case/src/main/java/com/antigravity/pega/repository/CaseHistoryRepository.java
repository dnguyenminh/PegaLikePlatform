package com.antigravity.pega.repository;

import com.antigravity.pega.domain.casemanagement.CaseHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CaseHistoryRepository extends JpaRepository<CaseHistory, Long> {
    List<CaseHistory> findByCaseIdOrderByCreatedAtDesc(String caseId);
}