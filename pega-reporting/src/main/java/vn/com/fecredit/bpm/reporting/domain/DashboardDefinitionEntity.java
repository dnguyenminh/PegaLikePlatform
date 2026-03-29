package vn.com.fecredit.bpm.reporting.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "dashboard_definitions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDefinitionEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String name;

    @Column
    private String label;

    @Column
    private String role;

    @Column(columnDefinition = "TEXT")
    private String layoutJson;

    @Builder.Default
    @Column
    private LocalDateTime createdAt = LocalDateTime.now();
}
