package vn.com.fecredit.bpm.core.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RuleRepository extends JpaRepository<Rule, UUID> {

    // --- Paginated search methods ---

    Page<Rule> findByRuleType(String ruleType, Pageable pageable);

    Page<Rule> findByAppliesTo(String appliesTo, Pageable pageable);

    Page<Rule> findByRuleTypeAndAppliesTo(String ruleType, String appliesTo, Pageable pageable);

    Page<Rule> findByStatus(RuleStatus status, Pageable pageable);

    // --- Exact match lookups ---

    Optional<Rule> findByRuleTypeAndNameAndAppliesTo(String ruleType, String name, String appliesTo);

    Optional<Rule> findByAppliesToAndNameAndRuleTypeAndRulesetName(
            String appliesTo, String name, String ruleType, String rulesetName);

    // --- List-based queries (kept for backward compatibility) ---

    List<Rule> findByAppliesToAndRuleType(String appliesTo, String ruleType);

    List<Rule> findByRuleType(String ruleType);

    List<Rule> findByStatus(RuleStatus status);

    // --- Rule Resolution query: find by tenant, ruleType, name, appliesTo, status in (AVAILABLE, CHECKED_IN) ---

    @Query("SELECT r FROM Rule r WHERE r.tenantId = :tenantId " +
            "AND r.ruleType = :ruleType AND r.name = :name AND r.appliesTo = :appliesTo " +
            "AND r.status IN :statuses ORDER BY r.version DESC")
    List<Rule> findForResolution(
            @Param("tenantId") UUID tenantId,
            @Param("ruleType") String ruleType,
            @Param("name") String name,
            @Param("appliesTo") String appliesTo,
            @Param("statuses") List<RuleStatus> statuses);

    // --- Rule Resolution query (no tenant filter) ---

    @Query("SELECT r FROM Rule r WHERE r.ruleType = :ruleType AND r.name = :name " +
            "AND r.appliesTo = :appliesTo AND r.status IN :statuses ORDER BY r.version DESC")
    List<Rule> findForResolutionNoTenant(
            @Param("ruleType") String ruleType,
            @Param("name") String name,
            @Param("appliesTo") String appliesTo,
            @Param("statuses") List<RuleStatus> statuses);

    // --- Rule Resolution query: find all rules for a class + ruleType ---

    @Query("SELECT r FROM Rule r WHERE r.ruleType = :ruleType AND r.appliesTo = :appliesTo " +
            "AND r.status IN :statuses ORDER BY r.version DESC")
    List<Rule> findAllForResolution(
            @Param("ruleType") String ruleType,
            @Param("appliesTo") String appliesTo,
            @Param("statuses") List<RuleStatus> statuses);

    // --- JSONB containment query ---

    @Query(value = "SELECT * FROM rules WHERE rule_type = :ruleType AND content @> cast(:json AS jsonb)",
            nativeQuery = true)
    List<Rule> findByRuleTypeAndJsonContent(@Param("ruleType") String ruleType, @Param("json") String json);

    // --- Ruleset queries ---

    List<Rule> findByRulesetNameAndRulesetVersion(String rulesetName, String rulesetVersion);

    List<Rule> findByRulesetName(String rulesetName);

    List<Rule> findByCheckoutBy(String checkoutBy);

    @Query("SELECT r FROM Rule r WHERE r.ruleType = :ruleType AND r.name = :name " +
            "AND r.appliesTo = :appliesTo AND r.rulesetName NOT LIKE '%:PERSONAL' " +
            "ORDER BY r.version DESC")
    List<Rule> findOriginals(@Param("ruleType") String ruleType,
                             @Param("name") String name,
                             @Param("appliesTo") String appliesTo);

    // --- Count versions of a rule (same ruleType + name + appliesTo) ---

    @Query("SELECT COUNT(r) FROM Rule r WHERE r.ruleType = :ruleType AND r.name = :name AND r.appliesTo = :appliesTo")
    long countVersions(@Param("ruleType") String ruleType,
                       @Param("name") String name,
                       @Param("appliesTo") String appliesTo);
}
