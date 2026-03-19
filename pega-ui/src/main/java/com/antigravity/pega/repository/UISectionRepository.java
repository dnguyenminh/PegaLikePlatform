package com.antigravity.pega.repository;

import com.antigravity.pega.domain.UISection;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UISectionRepository extends JpaRepository<UISection, Long> {
    Optional<UISection> findByName(String name);
}
