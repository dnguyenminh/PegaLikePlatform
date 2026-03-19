package com.antigravity.pega.domain.casemanagement;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Immutable audit trail for case actions.
 */
@Entity
@Table(name = "case_history")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CaseHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String caseId;

    @Column(nullable = false)
    private String action;

    private String fromStatus;
    private String toStatus;
    private String fromStage;
    private String toStage;
    private String performedBy;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String detailsJson;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}