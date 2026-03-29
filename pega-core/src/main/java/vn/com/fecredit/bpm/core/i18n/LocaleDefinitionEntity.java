package vn.com.fecredit.bpm.core.i18n;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "locale_definitions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LocaleDefinitionEntity {
    @Id
    @Column(name = "locale_code", length = 10)
    private String localeCode;

    @Column(name = "display_name", nullable = false, length = 100)
    private String displayName;

    @Builder.Default
    private String direction = "LTR";

    @Builder.Default
    @Column(name = "date_format")
    private String dateFormat = "MM/dd/yyyy";

    @Builder.Default
    @Column(name = "time_format")
    private String timeFormat = "HH:mm";

    @Builder.Default
    @Column(name = "number_format")
    private String numberFormat = "#,###.##";

    @Builder.Default
    @Column(name = "currency_code")
    private String currencyCode = "USD";

    @Builder.Default
    private boolean active = true;
}
