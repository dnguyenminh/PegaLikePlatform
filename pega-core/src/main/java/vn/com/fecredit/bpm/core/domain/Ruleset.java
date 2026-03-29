package vn.com.fecredit.bpm.core.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

/**
 * Ruleset Version entity — represents a versioned collection of Rules.
 * Lifecycle: OPEN → LOCKED → AVAILABLE (B5.1)
 * <ul>
 *   <li>OPEN: allows creating/updating/deleting rules in this ruleset version</li>
 *   <li>LOCKED: frozen for review, no write operations allowed</li>
 *   <li>AVAILABLE: published for production use in Rule Resolution</li>
 * </ul>
 */
@Entity
@Table(name = "rulesets",
        uniqueConstraints = @UniqueConstraint(
                name = "uq_ruleset_name_version",
                columnNames = {"name", "version"}))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Ruleset {

    @Id
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String version;  // "01.01" (MM.mm)

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RulesetStatus status;

    private String description;

    @Column(name = "created_by")
    private String createdBy;

    @Column(name = "created_at")
    private Instant createdAt;

    @Column(name = "updated_at")
    private Instant updatedAt;

    @Column(name = "locked_at")
    private Instant lockedAt;

    @Column(name = "locked_by")
    private String lockedBy;

    @Column(name = "published_at")
    private Instant publishedAt;

    @Column(name = "published_by")
    private String publishedBy;
}
