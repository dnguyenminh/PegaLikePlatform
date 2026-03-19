package com.antigravity.pega.domain.casemanagement;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Assignment — một bước công việc được giao cho Operator hoặc Workbasket.
 * Maps to Pega's Assign-Worklist / Assign-Workbasket.
 */
@Entity
@Table(name = "assignments")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssignmentEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String assignmentId;   // e.g., "ASSIGN-1001"

    @Column(nullable = false)
    private String caseId;

    private String flowInstanceId;

    @Column(nullable = false)
    private String stepName;

    private String assignedTo;     // operatorId (Worklist) hoặc null (Workbasket)
    private String workQueue;      // queueId (Workbasket) hoặc null (Worklist)

    @Column(nullable = false)
    @Builder.Default
    private String routingType = "Worklist"; // Worklist | Workbasket | SkillBased | RoundRobin | LoadBased

    @Column(nullable = false)
    @Builder.Default
    private String status = "Open"; // Open | Completed | Transferred | Skipped

    @Builder.Default
    private int priority = 10;

    @Column(columnDefinition = "TEXT")
    private String instructions;

    private LocalDateTime deadlineAt;
    private String completedBy;
    private LocalDateTime completedAt;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
