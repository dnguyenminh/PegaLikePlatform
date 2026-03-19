package com.antigravity.pega.repository;

import com.antigravity.pega.domain.casemanagement.AssignmentEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AssignmentRepository extends JpaRepository<AssignmentEntity, Long> {

    Optional<AssignmentEntity> findByAssignmentId(String assignmentId);

    List<AssignmentEntity> findByCaseId(String caseId);

    List<AssignmentEntity> findByAssignedToAndStatus(String assignedTo, String status);

    List<AssignmentEntity> findByWorkQueueAndStatus(String workQueue, String status);

    @Query("SELECT a FROM AssignmentEntity a WHERE a.assignedTo = :operatorId AND a.status = 'Open'")
    List<AssignmentEntity> findOpenByOperator(String operatorId);

    @Query("SELECT COUNT(a) FROM AssignmentEntity a WHERE a.assignedTo = :operatorId AND a.status = 'Open'")
    long countOpenByOperator(String operatorId);

    /** Đếm số assignment theo operator và trạng thái — dùng cho LoadBased/SkillBased routing */
    long countByAssignedToAndStatus(String assignedTo, String status);
}
