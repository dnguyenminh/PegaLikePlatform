package vn.com.fecredit.bpm.ui.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * Represents a UI Section rule in the BPM platform.
 * Follows Pega LSA standards for rule metadata.
 */
@Entity
@Table(name = "ui_sections")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UISection {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String description;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String content; // JSON string representing the layout

    private String app;

    @Column(name = "class_name")
    private String className;

    private String ruleset;
    private String version;

    private String updatedBy;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
