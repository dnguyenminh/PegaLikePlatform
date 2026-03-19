package com.antigravity.pega.repository;

import com.antigravity.pega.domain.AgentToolEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AgentToolRepository extends JpaRepository<AgentToolEntity, Long> {
}
