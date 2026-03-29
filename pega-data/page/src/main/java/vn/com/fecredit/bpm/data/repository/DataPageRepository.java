package vn.com.fecredit.bpm.data.repository;

import vn.com.fecredit.bpm.data.domain.data.DataPageDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DataPageRepository extends JpaRepository<DataPageDefinition, Long> {
    Optional<DataPageDefinition> findByName(String name);
    List<DataPageDefinition> findByObjectClass(String objectClass);
    List<DataPageDefinition> findBySourceType(String sourceType);
}