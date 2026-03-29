package vn.com.fecredit.bpm.core.core.event;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface EventAuditLogRepository extends JpaRepository<EventAuditLog, UUID> {

    List<EventAuditLog> findByEventTypeOrderByCreatedAtDesc(String eventType);

    List<EventAuditLog> findByAggregateTypeAndAggregateIdOrderByCreatedAtDesc(
            String aggregateType, String aggregateId);

    List<EventAuditLog> findByStatusOrderByCreatedAtDesc(String status);
}
