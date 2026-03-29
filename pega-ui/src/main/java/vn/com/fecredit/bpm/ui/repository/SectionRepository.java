package vn.com.fecredit.bpm.ui.repository;

import vn.com.fecredit.bpm.ui.domain.ui.SectionDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SectionRepository extends JpaRepository<SectionDefinition, Long> {
    List<SectionDefinition> findByClassName(String className);
    Optional<SectionDefinition> findByNameAndClassName(String name, String className);
    List<SectionDefinition> findBySectionType(String sectionType);
    List<SectionDefinition> findByHarnessType(String harnessType);
}