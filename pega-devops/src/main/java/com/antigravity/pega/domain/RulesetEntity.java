package com.antigravity.pega.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "rulesets")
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
    private Instant createdAt = Instant.now();

    @Builder.Default
    private Instant updatedAt = Instant.now();

    @Builder.Default
    private boolean locked = false;

    @OneToMany(mappedBy = "ruleset", cascade = CascadeType.ALL)
    private List<RulesetVersionEntity> versions;
}
