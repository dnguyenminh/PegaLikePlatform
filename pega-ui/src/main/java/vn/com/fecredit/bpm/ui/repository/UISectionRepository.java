package vn.com.fecredit.bpm.ui.repository;

import vn.com.fecredit.bpm.ui.domain.UISection;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UISectionRepository extends JpaRepository<UISection, Long> {
    Optional<UISection> findByName(String name);
}
