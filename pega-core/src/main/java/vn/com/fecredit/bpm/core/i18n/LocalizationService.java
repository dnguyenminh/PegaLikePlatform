package vn.com.fecredit.bpm.core.i18n;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class LocalizationService {

    private final LocaleDefinitionRepository localeRepo;
    private final FieldLocalizationRepository fieldRepo;
    private final MessageBundleRepository bundleRepo;

    public List<LocaleDefinitionEntity> getActiveLocales() {
        return localeRepo.findByActiveTrue();
    }

    public Map<String, String> getMessages(String bundleId, String localeCode) {
        return bundleRepo.findByBundleIdAndLocaleCode(bundleId, localeCode).stream()
                .collect(Collectors.toMap(MessageBundleEntity::getMessageKey, MessageBundleEntity::getTranslatedValue));
    }

    public Map<String, String> getFieldTranslations(String entityType, String entityId, String localeCode) {
        return fieldRepo.findByEntityTypeAndEntityIdAndLocaleCode(entityType, entityId, localeCode).stream()
                .collect(Collectors.toMap(FieldLocalizationEntity::getFieldName, FieldLocalizationEntity::getTranslatedValue));
    }

    public void setFieldTranslation(String entityType, String entityId, String fieldName, String localeCode, String value) {
        var existing = fieldRepo.findByEntityTypeAndEntityIdAndFieldNameAndLocaleCode(entityType, entityId, fieldName, localeCode);
        if (existing.isPresent()) {
            existing.get().setTranslatedValue(value);
            fieldRepo.save(existing.get());
        } else {
            fieldRepo.save(FieldLocalizationEntity.builder()
                    .entityType(entityType).entityId(entityId)
                    .fieldName(fieldName).localeCode(localeCode)
                    .translatedValue(value).build());
        }
    }

    public void setMessage(String bundleId, String messageKey, String localeCode, String value) {
        var existing = bundleRepo.findByBundleIdAndMessageKeyAndLocaleCode(bundleId, messageKey, localeCode);
        if (existing.isPresent()) {
            existing.get().setTranslatedValue(value);
            bundleRepo.save(existing.get());
        } else {
            bundleRepo.save(MessageBundleEntity.builder()
                    .bundleId(bundleId).messageKey(messageKey)
                    .localeCode(localeCode).translatedValue(value).build());
        }
    }
}
