package vn.com.fecredit.bpm.workflow.repository;

import vn.com.fecredit.bpm.workflow.domain.workflow.WaitStepDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface WaitStepRepository extends JpaRepository<WaitStepDefinition, Long> {
    Optional<WaitStepDefinition> findByFlowNameAndShapeId(String flowName, String shapeId);
}
