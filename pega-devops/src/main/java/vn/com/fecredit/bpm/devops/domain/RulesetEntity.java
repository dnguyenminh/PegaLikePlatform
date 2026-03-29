package vn.com.fecredit.bpm.devops.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "devops_rulesets")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RulesetEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String label;
    private String description;

    @Builder.Default
    @Column(name = "created_at")
    private Instant createdAt = Instant.now();

    @Builder.Default
    @Column(name = "updated_at")
    private Instant updatedAt = Instant.now();

    @Builder.Default
    private boolean locked = false;

    @OneToMany(mappedBy = "ruleset", cascade = CascadeType.ALL)
    private List<RulesetVersionEntity> versions;
}
