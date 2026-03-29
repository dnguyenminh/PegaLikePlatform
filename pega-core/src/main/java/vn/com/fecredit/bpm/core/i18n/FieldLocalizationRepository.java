package vn.com.fecredit.bpm.core.i18n;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface FieldLocalizationRepository extends JpaRepository<FieldLocalizationEntity, Long> {
    List<FieldLocalizationEntity> findByEntityTypeAndEntityIdAndLocaleCode(String entityType, String entityId, String localeCode);
    Optional<FieldLocalizationEntity> findByEntityTypeAndEntityIdAndFieldNameAndLocaleCode(String entityType, String entityId, String fieldName, String localeCode);
    List<FieldLocalizationEntity> findByLocaleCode(String localeCode);
}
