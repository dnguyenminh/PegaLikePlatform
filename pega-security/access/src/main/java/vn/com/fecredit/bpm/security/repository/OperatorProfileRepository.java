package vn.com.fecredit.bpm.security.repository;

import vn.com.fecredit.bpm.security.domain.security.OperatorProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OperatorProfileRepository extends JpaRepository<OperatorProfile, Long> {
    Optional<OperatorProfile> findByOperatorId(String operatorId);
    Optional<OperatorProfile> findByEmail(String email);
    List<OperatorProfile> findByDepartment(String department);
    List<OperatorProfile> findByOrganization(String organization);
    List<OperatorProfile> findByDisabledFalseAndLockedFalse();
}