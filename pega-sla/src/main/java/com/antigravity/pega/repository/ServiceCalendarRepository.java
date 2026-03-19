package com.antigravity.pega.repository;

import com.antigravity.pega.domain.sla.ServiceCalendarEntity;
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
