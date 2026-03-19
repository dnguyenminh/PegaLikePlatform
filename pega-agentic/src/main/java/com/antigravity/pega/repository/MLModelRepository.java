package com.antigravity.pega.repository;

import com.antigravity.pega.domain.MLModelEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MLModelRepository extends JpaRepository<MLModelEntity, Long> {
}
