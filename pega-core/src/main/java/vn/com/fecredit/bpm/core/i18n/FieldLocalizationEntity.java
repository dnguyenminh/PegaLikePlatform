package vn.com.fecredit.bpm.core.i18n;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "field_localizations",
       uniqueConstraints = @UniqueConstraint(columnNames = {"entity_type", "entity_id", "field_name", "locale_code"}))
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FieldLocalizationEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "entity_type", nullable = false, length = 50)
    private String entityType;

    @Column(name = "entity_id", nullable = false)
    private String entityId;

    @Column(name = "field_name", nullable = false, length = 100)
    private String fieldName;

    @Column(name = "locale_code", nullable = false, length = 10)
    private String localeCode;

    @Column(name = "translated_value", nullable = false, columnDefinition = "TEXT")
    private String translatedValue;
}
