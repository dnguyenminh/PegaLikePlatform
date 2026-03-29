package vn.com.fecredit.bpm.core.i18n;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "message_bundles",
       uniqueConstraints = @UniqueConstraint(columnNames = {"bundle_id", "message_key", "locale_code"}))
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MessageBundleEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "bundle_id", nullable = false, length = 50)
    private String bundleId;

    @Column(name = "message_key", nullable = false)
    private String messageKey;

    @Column(name = "locale_code", nullable = false, length = 10)
    private String localeCode;

    @Column(name = "translated_value", nullable = false, columnDefinition = "TEXT")
    private String translatedValue;
}
