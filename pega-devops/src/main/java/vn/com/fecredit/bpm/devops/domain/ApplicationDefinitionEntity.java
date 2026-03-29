package vn.com.fecredit.bpm.devops.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "application_definitions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationDefinitionEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String label;
    private String version;
    private String description;
    private String builtOnAppName;
    private String builtOnAppVersion;

    @Builder.Default
    private Instant createdAt = Instant.now();

    @ManyToMany
    @JoinTable(
        name = "app_ruleset_stack",
        joinColumns = @JoinColumn(name = "application_id"),
        inverseJoinColumns = @JoinColumn(name = "ruleset_id")
    )
    private List<RulesetEntity> rulesets;
}
