package vn.com.fecredit.bpm.core.i18n;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LocaleDefinitionRepository extends JpaRepository<LocaleDefinitionEntity, String> {
    List<LocaleDefinitionEntity> findByActiveTrue();
}
