package vn.com.fecredit.bpm.security.repository;

import vn.com.fecredit.bpm.security.domain.Operator;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface OperatorRepository extends JpaRepository<Operator, String> {
    Optional<Operator> findByOperatorId(String operatorId);
}
