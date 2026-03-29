package vn.com.fecredit.bpm.decision.repository;

import vn.com.fecredit.bpm.decision.domain.rules.DataTransformDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DataTransformRepository extends JpaRepository<DataTransformDefinition, Long> {

    List<DataTransformDefinition> findByClassName(String className);

    Optional<DataTransformDefinition> findByNameAndClassName(String name, String className);

    Optional<DataTransformDefinition> findByName(String name);

    List<DataTransformDefinition> findByIsDefaultTrue();

    Optional<DataTransformDefinition> findByClassNameAndIsDefaultTrue(String className);
}