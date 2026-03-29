package vn.com.fecredit.bpm.devops.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "ruleset_versions", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"ruleset_id", "version"})
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RulesetVersionEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "ruleset_id")
    private RulesetEntity ruleset;

    @Column(nullable = false)
    private String version; // Format: 01-01-01

    @Builder.Default
    private String status = "OPEN"; // OPEN, LOCKED, AVAILABLE

    private String passwordHash;
    private String description;
    private String createdBy;
    private Instant lockedAt;

    @Builder.Default
    private Instant createdAt = Instant.now();
}
