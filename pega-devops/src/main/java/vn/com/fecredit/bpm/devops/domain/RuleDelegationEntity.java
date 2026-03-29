package vn.com.fecredit.bpm.devops.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "rule_delegations")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RuleDelegationEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String ruleId;

    @Column(nullable = false)
    private String operatorId;

    private String comments;

    @Builder.Default
    private Instant delegatedAt = Instant.now();
}
