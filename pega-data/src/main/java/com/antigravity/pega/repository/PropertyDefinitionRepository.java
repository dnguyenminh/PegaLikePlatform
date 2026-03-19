package com.antigravity.pega.repository;

import com.antigravity.pega.domain.data.PropertyDefinitionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PropertyDefinitionRepository extends JpaRepository<PropertyDefinitionEntity, Long> {
    List<PropertyDefinitionEntity> findByClassName(String className);
    Optional<PropertyDefinitionEntity> findByClassNameAndPropertyName(String className, String propertyName);
    void deleteByClassNameAndPropertyName(String className, String propertyName);
}
