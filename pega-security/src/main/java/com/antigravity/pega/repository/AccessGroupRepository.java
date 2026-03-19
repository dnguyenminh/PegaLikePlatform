package com.antigravity.pega.repository;

import com.antigravity.pega.domain.AccessGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface AccessGroupRepository extends JpaRepository<AccessGroup, String> {
    Optional<AccessGroup> findByGroupName(String groupName);
}
