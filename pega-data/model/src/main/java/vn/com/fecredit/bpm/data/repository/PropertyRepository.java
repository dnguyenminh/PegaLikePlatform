package vn.com.fecredit.bpm.data.repository;

import vn.com.fecredit.bpm.data.domain.PropertyRule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PropertyRepository extends JpaRepository<PropertyRule, Long> {
    List<PropertyRule> findByClassName(String className);
}
