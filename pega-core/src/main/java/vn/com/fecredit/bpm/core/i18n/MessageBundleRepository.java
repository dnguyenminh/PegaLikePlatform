package vn.com.fecredit.bpm.core.i18n;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface MessageBundleRepository extends JpaRepository<MessageBundleEntity, Long> {
    List<MessageBundleEntity> findByBundleIdAndLocaleCode(String bundleId, String localeCode);
    Optional<MessageBundleEntity> findByBundleIdAndMessageKeyAndLocaleCode(String bundleId, String messageKey, String localeCode);
}
