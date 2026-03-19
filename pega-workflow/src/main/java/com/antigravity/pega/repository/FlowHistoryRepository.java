package com.antigravity.pega.repository;

import com.antigravity.pega.domain.workflow.FlowHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FlowHistoryRepository extends JpaRepository<FlowHistory, Long> {
    List<FlowHistory> findByFlowInstanceIdOrderByExecutedAtAsc(Long flowInstanceId);
}
