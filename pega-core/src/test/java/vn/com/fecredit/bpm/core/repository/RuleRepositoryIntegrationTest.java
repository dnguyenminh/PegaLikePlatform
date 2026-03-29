package vn.com.fecredit.bpm.core.repository;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest(properties = {
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect",
    "spring.datasource.url=jdbc:postgresql://localhost:5432/postgres",
    "spring.datasource.username=postgres",
    "spring.datasource.password=postgres",
    "spring.datasource.driver-class-name=org.postgresql.Driver"
})
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@EnabledIfSystemProperty(named = "spring.profiles.active", matches = ".*integration.*")
class RuleRepositoryIntegrationTest {

    @Autowired
    private RuleRepository ruleRepository;

    private static final ObjectMapper mapper = new ObjectMapper();

    @BeforeEach
    void setup() {
        ruleRepository.deleteAll();
    }

    @Test
    void shouldSaveAndQueryByJsonbContainment() {
        // Given a complex UI metadata payload
        ObjectNode uiMetadata = mapper.createObjectNode();
        uiMetadata.put("portalType", "STUDIO");

        var now = Instant.now();
        Rule rule = Rule.builder()
                .id(UUID.randomUUID())
                .rulesetName("App-UI")
                .rulesetVersion("01-01-01")
                .appliesTo("My-App")
                .name("MainPortal")
                .ruleType("Rule-Portal")
                .tenantId(UUID.randomUUID())
                .status(RuleStatus.AVAILABLE)
                .content(uiMetadata)
                .createdAt(now)
                .updatedAt(now)
                .build();

        ruleRepository.saveAndFlush(rule);

        // When queried using native JSONB containment operator @>
        String jsonSearch = "{\"portalType\": \"STUDIO\"}";
        List<Rule> foundRules = ruleRepository.findByRuleTypeAndJsonContent("Rule-Portal", jsonSearch);

        // Then
        assertThat(foundRules).hasSize(1);
        assertThat(foundRules.get(0).getName()).isEqualTo("MainPortal");
        assertThat(foundRules.get(0).getContent().get("portalType").asText()).isEqualTo("STUDIO");
    }
}
