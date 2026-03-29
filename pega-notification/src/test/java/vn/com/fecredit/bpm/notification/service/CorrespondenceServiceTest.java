package vn.com.fecredit.bpm.notification.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.notification.domain.*;
import vn.com.fecredit.bpm.notification.repository.NotificationLogRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CorrespondenceServiceTest {

    @Mock
    private RuleRepository ruleRepository;

    @Mock
    private NotificationLogRepository notificationLogRepository;

    private CorrespondenceServiceImpl correspondenceService;
    private final ObjectMapper mapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        correspondenceService = new CorrespondenceServiceImpl(ruleRepository, notificationLogRepository);
    }

    @Test
    void interpolate_replacesPropertyPlaceholders() {
        String template = "Hello <<.customerName>>, your case <<.caseId>> is <<.status>>.";
        Map<String, Object> props = Map.of(
                "customerName", "John",
                "caseId", "C-10001",
                "status", "Open"
        );

        String result = correspondenceService.interpolate(template, props);

        assertThat(result).isEqualTo("Hello John, your case C-10001 is Open.");
    }

    @Test
    void interpolate_preservesUnresolvedPlaceholders() {
        String template = "Case <<.caseId>> assigned to <<.unknownProp>>.";
        Map<String, Object> props = Map.of("caseId", "C-100");

        String result = correspondenceService.interpolate(template, props);

        assertThat(result).isEqualTo("Case C-100 assigned to <<.unknownProp>>.");
    }

    @Test
    void interpolate_handlesNestedProperties() {
        String template = "Customer: <<.customer.name>>";
        Map<String, Object> props = Map.of("customer", Map.of("name", "Alice"));

        String result = correspondenceService.interpolate(template, props);

        assertThat(result).isEqualTo("Customer: Alice");
    }

    @Test
    void interpolate_returnsNullForNullTemplate() {
        assertThat(correspondenceService.interpolate(null, Map.of())).isNull();
    }

    @Test
    void interpolate_returnsEmptyForEmptyTemplate() {
        assertThat(correspondenceService.interpolate("", Map.of())).isEmpty();
    }

    @Test
    void interpolate_noPlaceholders_returnsOriginal() {
        String plain = "No placeholders here.";
        assertThat(correspondenceService.interpolate(plain, Map.of("x", "y"))).isEqualTo(plain);
    }

    @Test
    void resolveCorrespondence_returnsDefinitionFromRule() {
        ObjectNode content = mapper.createObjectNode();
        content.put("correspondenceType", "EMAIL");
        content.put("subject", "Case <<.caseId>> created");
        content.put("bodyTemplate", "Dear <<.operatorId>>, case <<.caseId>> was created.");
        content.putArray("toAddresses").add("admin@example.com");
        content.putArray("ccAddresses");
        content.put("fromAddress", "noreply@bpm.com");

        Rule rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setRuleType("Rule-Obj-Corr");
        rule.setName("CaseCreatedNotification");
        rule.setAppliesTo("@baseclass");
        rule.setVersion("01.01.01");
        rule.setStatus(RuleStatus.AVAILABLE);
        rule.setContent(content);

        when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Obj-Corr"), eq("CaseCreatedNotification"), eq("@baseclass"), anyList()))
                .thenReturn(List.of(rule));

        Optional<CorrespondenceDefinition> result =
                correspondenceService.resolveCorrespondence("CaseCreatedNotification", "@baseclass");

        assertThat(result).isPresent();
        CorrespondenceDefinition def = result.get();
        assertThat(def.channel()).isEqualTo(NotificationChannel.EMAIL);
        assertThat(def.subject()).isEqualTo("Case <<.caseId>> created");
        assertThat(def.body()).isEqualTo("Dear <<.operatorId>>, case <<.caseId>> was created.");
        assertThat(def.recipients()).containsExactly("admin@example.com");
    }

    @Test
    void resolveCorrespondence_returnsEmptyWhenNotFound() {
        when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of());

        Optional<CorrespondenceDefinition> result =
                correspondenceService.resolveCorrespondence("NonExistent", "@baseclass");

        assertThat(result).isEmpty();
    }

    @Test
    void sendCorrespondence_sendsEmailSuccessfully() {
        ObjectNode content = mapper.createObjectNode();
        content.put("correspondenceType", "EMAIL");
        content.put("subject", "Case <<.caseId>>");
        content.put("bodyTemplate", "Hello <<.operatorId>>");
        content.putArray("toAddresses").add("user@test.com");

        Rule rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setContent(content);
        rule.setStatus(RuleStatus.AVAILABLE);

        when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of(rule));

        NotificationResult result = correspondenceService.sendCorrespondence(
                "TestCorr", "@baseclass",
                Map.of("caseId", "C-100", "operatorId", "admin"),
                "C-100", "case.created");

        assertThat(result.status()).isEqualTo(NotificationResult.NotificationStatus.SENT);
        verify(notificationLogRepository, atLeastOnce()).save(any());
    }

    @Test
    void sendCorrespondence_returnsFailureWhenRuleNotFound() {
        when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of());

        NotificationResult result = correspondenceService.sendCorrespondence(
                "Missing", "@baseclass", Map.of(), null, "case.created");

        assertThat(result.status()).isEqualTo(NotificationResult.NotificationStatus.FAILED);
        assertThat(result.errorMessage()).contains("not found");
    }

    @Test
    void buildRequest_interpolatesAllFields() {
        CorrespondenceDefinition def = new CorrespondenceDefinition(
                NotificationChannel.SMS,
                null,
                "Case <<.caseId>> needs action by <<.operatorId>>",
                List.of("<<.operatorId>>"),
                List.of(), List.of(), null,
                Map.of(), null, null
        );

        NotificationRequest request = correspondenceService.buildRequest(
                def, Map.of("caseId", "C-200", "operatorId", "op1"), "C-200", "case.assigned");

        assertThat(request.channel()).isEqualTo(NotificationChannel.SMS);
        assertThat(request.body()).isEqualTo("Case C-200 needs action by op1");
        assertThat(request.recipients()).containsExactly("op1");
        assertThat(request.caseId()).isEqualTo("C-200");
    }

    @Test
    void sendCorrespondence_smsChannel() {
        ObjectNode content = mapper.createObjectNode();
        content.put("correspondenceType", "SMS");
        content.put("bodyTemplate", "SMS: Case <<.caseId>>");
        content.putArray("toAddresses").add("+84123456789");

        Rule rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setContent(content);
        rule.setStatus(RuleStatus.AVAILABLE);

        when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of(rule));

        NotificationResult result = correspondenceService.sendCorrespondence(
                "SmsCorr", "@baseclass", Map.of("caseId", "C-300"), "C-300", "case.created");

        assertThat(result.status()).isEqualTo(NotificationResult.NotificationStatus.SENT);
    }

    @Test
    void sendCorrespondence_pushChannel() {
        ObjectNode content = mapper.createObjectNode();
        content.put("correspondenceType", "PUSH");
        content.put("subject", "Push: <<.caseId>>");
        content.put("bodyTemplate", "Action needed");
        content.putArray("toAddresses").add("device-token-123");

        Rule rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setContent(content);
        rule.setStatus(RuleStatus.AVAILABLE);

        when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of(rule));

        NotificationResult result = correspondenceService.sendCorrespondence(
                "PushCorr", "@baseclass", Map.of("caseId", "C-400"), "C-400", "case.assigned");

        assertThat(result.status()).isEqualTo(NotificationResult.NotificationStatus.SENT);
    }
}
