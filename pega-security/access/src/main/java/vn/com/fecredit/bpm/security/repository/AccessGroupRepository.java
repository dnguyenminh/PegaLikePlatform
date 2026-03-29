package vn.com.fecredit.bpm.security.repository;

import vn.com.fecredit.bpm.security.domain.AccessGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface AccessGroupRepository extends JpaRepository<AccessGroup, String> {
    Optional<AccessGroup> findByGroupName(String groupName);
}
