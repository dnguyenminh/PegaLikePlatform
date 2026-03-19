package com.antigravity.pega.domain.casemanagement;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Case Type definition - blueprint for creating case instances.
 * Maps to Pega's Rule-Obj-CaseType.
 */
@Entity
@Table(name = "case_types")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CaseType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String label;

    @Column(nullable = false)
    private String appName;

    @Column(nullable = false)
    private String rulesetName;

    @Column(nullable = false)
    private String rulesetVersion;

    @Column(nullable = false)
    private String dataClass;

    private String startingProcess;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String stagesJson;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String slaJson;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String defaultValuesJson;

    private String description;
    private String category;
    private String iconUrl;

    @Column(nullable = false)
    @Builder.Default
    private String status = "Available";

    private String createdBy;
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
    private String updatedBy;
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}