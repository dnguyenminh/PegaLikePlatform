package com.antigravity.pega.repository;

import com.antigravity.pega.domain.AIAgentEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AIAgentRepository extends JpaRepository<AIAgentEntity, Long> {
}
