package vn.com.fecredit.bpm.core.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import vn.com.fecredit.bpm.core.domain.Ruleset;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RulesetRepository extends JpaRepository<Ruleset, UUID> {

    List<Ruleset> findByNameOrderByVersionDesc(String name);

    Optional<Ruleset> findByNameAndVersion(String name, String version);

    Optional<Ruleset> findFirstByNameOrderByVersionDesc(String name);

    boolean existsByName(String name);
}
