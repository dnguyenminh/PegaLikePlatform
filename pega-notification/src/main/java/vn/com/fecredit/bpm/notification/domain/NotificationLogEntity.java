package vn.com.fecredit.bpm.notification.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "notification_log")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificationLogEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "template_id")
    private NotificationTemplateEntity template;

    @Column(nullable = false)
    private String recipient;

    @Column(nullable = false)
    private String channel;

    private String status; // SENT, FAILED, DELIVERED
    private String subject;
    private String body;
    private String errorMessage;

    @Builder.Default
    private Instant sentAt = Instant.now();
}
