package com.antigravity.pega.repository;

import com.antigravity.pega.domain.AccessRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface AccessRoleRepository extends JpaRepository<AccessRole, String> {
    Optional<AccessRole> findByRoleName(String roleName);
}
