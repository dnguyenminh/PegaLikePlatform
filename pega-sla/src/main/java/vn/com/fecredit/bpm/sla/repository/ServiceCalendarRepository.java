package vn.com.fecredit.bpm.sla.repository;

import vn.com.fecredit.bpm.sla.domain.sla.ServiceCalendarEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository cho Service Calendar.
 */
@Repository
public interface ServiceCalendarRepository extends JpaRepository<ServiceCalendarEntity, Long> {

    Optional<ServiceCalendarEntity> findByName(String name);
}
