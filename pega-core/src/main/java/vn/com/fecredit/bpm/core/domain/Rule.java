package vn.com.fecredit.bpm.core.domain;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Instant;
import java.util.UUID;

/**
 * Schema-less Rule Entity — trung tâm của toàn bộ hệ thống BPM Platform.
 * Lưu trữ 158 loại Rule trong 28 nhóm dưới dạng JSONB metadata.
 * Mỗi rule_type có JSON schema riêng, content field chứa payload schema-less.
 */
@Entity
@Table(name = "rules")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Rule {

    @Id
    private UUID id;

    @Column(name = "rule_type")
    private String ruleType;       // "Rule-Obj-Flow", "Rule-HTML-Section"...

    private String name;

    @Column(name = "applies_to")
    private String appliesTo;      // Class name: "Work-Loan"

    private String version;        // "01.01.01" (MM.mm.pp)

    @Enumerated(EnumType.STRING)
    private RuleStatus status;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private JsonNode content;      // JSONB payload — schema-less

    @Column(name = "tenant_id")
    private UUID tenantId;

    @Column(name = "ruleset_name")
    private String rulesetName;

    @Column(name = "ruleset_version")
    private String rulesetVersion;

    @Column(name = "created_by")
    private String createdBy;

    @Column(name = "created_at")
    private Instant createdAt;

    @Column(name = "updated_at")
    private Instant updatedAt;

    @Column(name = "checkout_by")
    private String checkoutBy;     // Operator đang checkout rule

    @Column(name = "checkout_at")
    private Instant checkoutAt;    // Thời điểm checkout
}
