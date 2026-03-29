package vn.com.fecredit.bpm.core.i18n;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/i18n")
@RequiredArgsConstructor
public class LocalizationController {

    private final LocalizationService localizationService;
    private final LocaleDefinitionRepository localeRepo;

    @GetMapping("/locales")
    public ResponseEntity<List<LocaleDefinitionEntity>> listLocales() {
        return ResponseEntity.ok(localeRepo.findAll());
    }

    @GetMapping("/locales/active")
    public ResponseEntity<List<LocaleDefinitionEntity>> activeLocales() {
        return ResponseEntity.ok(localizationService.getActiveLocales());
    }

    @PostMapping("/locales")
    public ResponseEntity<LocaleDefinitionEntity> createLocale(@RequestBody LocaleDefinitionEntity locale) {
        return ResponseEntity.ok(localeRepo.save(locale));
    }

    @GetMapping("/messages/{bundleId}")
    public ResponseEntity<Map<String, String>> getMessages(
            @PathVariable String bundleId,
            @RequestParam(defaultValue = "en-US") String locale) {
        return ResponseEntity.ok(localizationService.getMessages(bundleId, locale));
    }

    @PostMapping("/messages/{bundleId}")
    public ResponseEntity<Void> setMessage(
            @PathVariable String bundleId,
            @RequestParam String key,
            @RequestParam String locale,
            @RequestBody String value) {
        localizationService.setMessage(bundleId, key, locale, value);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/fields/{entityType}/{entityId}")
    public ResponseEntity<Map<String, String>> getFieldTranslations(
            @PathVariable String entityType,
            @PathVariable String entityId,
            @RequestParam(defaultValue = "en-US") String locale) {
        return ResponseEntity.ok(localizationService.getFieldTranslations(entityType, entityId, locale));
    }

    @PostMapping("/fields/{entityType}/{entityId}")
    public ResponseEntity<Void> setFieldTranslation(
            @PathVariable String entityType,
            @PathVariable String entityId,
            @RequestParam String field,
            @RequestParam String locale,
            @RequestBody String value) {
        localizationService.setFieldTranslation(entityType, entityId, field, locale, value);
        return ResponseEntity.ok().build();
    }
}
