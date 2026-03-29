package vn.com.fecredit.bpm.notification.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "in_app_notifications")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InAppNotificationEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String operatorId;

    private String title;

    @Column(nullable = false)
    private String message;

    @Builder.Default
    private boolean isRead = false;

    private String actionUrl;

    @Builder.Default
    private Instant createdAt = Instant.now();
}
