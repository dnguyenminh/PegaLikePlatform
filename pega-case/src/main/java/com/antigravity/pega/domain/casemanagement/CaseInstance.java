package com.antigravity.pega.domain.casemanagement;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;

/**
 * Case Instance - a running instance of a Case Type.
 * Maps to Pega's pxObjClass / Work-Cover-*.
 * Case data stored as JSON to support dynamic schema (like Pega's pzPVStream).
 */
@Entity
@Table(name = "case_instances")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CaseInstance {

    @Id
    @Column(length = 50)
    private String id;  // e.g., "C-10001"

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "case_type_id")
    @JsonIgnore
    private CaseType caseType;

    @Column(nullable = false)
    @Builder.Default
    private String status = "New";

    private String currentStage;
    private String currentStep;

    @Builder.Default
    private int urgency = 10;

    @Column(nullable = false)
    @Builder.Default
    private String priority = "Medium";

    private String assignedTo;
    private String workQueue;
    private String parentCaseId;

    @Lob
    @Column(columnDefinition = "TEXT")
    @Builder.Default
    private String caseDataJson = "{}";

    private LocalDateTime slaGoalAt;
    private LocalDateTime slaDeadlineAt;

    private String createdBy;
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    /**
     * Generate next case ID using sequence pattern.
     */
    public static String generateCaseId(long sequence) {
        // Tests and examples rely on simple IDs like "C-1", "C-2" etc.
        return String.format("C-%d", sequence);
    }
}