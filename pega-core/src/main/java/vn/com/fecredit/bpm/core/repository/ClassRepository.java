package vn.com.fecredit.bpm.core.repository;

import vn.com.fecredit.bpm.core.domain.ClassRule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ClassRepository extends JpaRepository<ClassRule, Long> {
    Optional<ClassRule> findByName(String name);
}
