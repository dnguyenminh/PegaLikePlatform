package com.antigravity.pega.repository;

import com.antigravity.pega.domain.PropertyRule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PropertyRepository extends JpaRepository<PropertyRule, Long> {
    List<PropertyRule> findByClassName(String className);
}
