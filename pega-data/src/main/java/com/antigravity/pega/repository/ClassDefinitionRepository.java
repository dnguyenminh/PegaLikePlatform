package com.antigravity.pega.repository;

import com.antigravity.pega.domain.data.ClassDefinitionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ClassDefinitionRepository extends JpaRepository<ClassDefinitionEntity, Long> {
    Optional<ClassDefinitionEntity> findByClassName(String className);
    List<ClassDefinitionEntity> findByParentClassName(String parentClassName);
    boolean existsByClassName(String className);
}
