package vn.com.fecredit.bpm.notification.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "notification_templates")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificationTemplateEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(nullable = false)
    private String channel; // EMAIL, SMS, IN_APP

    private String subjectTemplate;

    public String getChannel() {
        return this.channel == null ? "EMAIL" : this.channel;
    }

    @Column(nullable = false)
    private String bodyTemplate;

    @Builder.Default
    private Instant createdAt = Instant.now();

    @Builder.Default
    private Instant updatedAt = Instant.now();

    public String getSubject() {
        return this.subjectTemplate;
    }

    public void setSubject(String subject) {
        this.subjectTemplate = subject;
    }
}
