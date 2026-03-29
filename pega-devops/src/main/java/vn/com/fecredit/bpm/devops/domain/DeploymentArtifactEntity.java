package vn.com.fecredit.bpm.devops.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "deployment_artifacts")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DeploymentArtifactEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "application_id")
    private ApplicationDefinitionEntity application;

    private String name;
    private String version;
    private String artifactPath;
    private String checksum;

    @Builder.Default
    private String status = "CREATED"; // CREATED, UPLOADED, DEPLOYED, FAILED

    @Builder.Default
    private Instant createdAt = Instant.now();
}
