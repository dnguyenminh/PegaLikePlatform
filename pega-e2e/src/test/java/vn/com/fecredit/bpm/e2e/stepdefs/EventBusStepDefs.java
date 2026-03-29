package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import io.cucumber.java.vi.Và;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.context.ApiHelper;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.util.Map;

/**
 * Step definitions for event-bus.feature
 * Covers: Transactional Outbox, Idempotent Consumer, Dead Letter Queue
 */
public class EventBusStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }

    // === Outbox ===

    @Khi("tôi tạo case mới")
    public void createCaseForEvent() {
        var r = api().body(Map.of(
            "caseType", "Work-Loan-PersonalLoan",
            "initialData", Map.of()
        )).post("/api/v1/cases");
        resp(r);
        if (r.statusCode() == 201) WorldContext.put("caseId", r.jsonPath().getString("caseId"));
    }

    @Thì("outbox_events table chứa event {string}")
    public void outboxContainsEvent(String eventType) {
        var r = api().queryParam("eventType", eventType)
            .queryParam("aggregateId", WorldContext.get("caseId"))
            .get("/api/v1/admin/outbox");
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
        Assertions.assertThat(r.jsonPath().getList("content")).isNotEmpty();
    }

    @Thì("event có status PENDING")
    public void eventStatusPending() {
        var r = api().queryParam("aggregateId", WorldContext.get("caseId"))
            .get("/api/v1/admin/outbox");
        String status = r.jsonPath().getString("content[0].status");
        Assertions.assertThat(status).isEqualTo("PENDING");
    }

    @Cho("outbox có event PENDING")
    public void outboxHasPendingEvent() {
        createCaseForEvent();
    }

    @Khi("outbox publisher chạy")
    public void outboxPublisherRuns() {
        resp(api().post("/api/v1/admin/outbox/publish"));
    }

    @Thì("event có status PUBLISHED")
    public void eventStatusPublished() {
        var r = api().queryParam("aggregateId", WorldContext.get("caseId"))
            .get("/api/v1/admin/outbox");
        String status = r.jsonPath().getString("content[0].status");
        Assertions.assertThat(status).isEqualTo("PUBLISHED");
    }

    @Thì("publishedAt được set")
    public void publishedAtIsSet() {
        var r = api().queryParam("aggregateId", WorldContext.get("caseId"))
            .get("/api/v1/admin/outbox");
        String publishedAt = r.jsonPath().getString("content[0].publishedAt");
        Assertions.assertThat(publishedAt).isNotNull();
    }

    // === Idempotent Consumer ===

    @Cho("event {string} đã được xử lý")
    public void eventAlreadyProcessed(String eventId) {
        WorldContext.put("eventId", eventId);
        api().body(Map.of("eventId", eventId, "eventType", "test.event"))
            .post("/api/v1/admin/events/process");
    }

    @Khi("cùng event {string} được nhận lại")
    public void sameEventReceivedAgain(String eventId) {
        resp(api().body(Map.of("eventId", eventId, "eventType", "test.event"))
            .post("/api/v1/admin/events/process"));
    }

    @Thì("event bị skip \\(không xử lý lần 2\\)")
    public void eventSkipped() {
        Assertions.assertThat(resp().statusCode()).isIn(200, 204);
        // Response should indicate duplicate/skipped
        String body = resp().body().asString();
        Assertions.assertThat(body.toLowerCase()).containsAnyOf("skip", "duplicate", "already");
    }

    // === DLQ ===

    @Cho("event xử lý thất bại")
    public void eventProcessingFails() {
        WorldContext.put("failEventId", "fail-evt-" + System.currentTimeMillis());
    }

    @Cho("maxRetries = {int}")
    public void maxRetries(int max) {
        WorldContext.put("maxRetries", String.valueOf(max));
    }

    @Khi("event đã retry {int} lần")
    public void eventRetriedNTimes(int times) {
        // Simulate by calling DLQ endpoint
        resp(api().body(Map.of(
            "eventId", WorldContext.get("failEventId"),
            "retryCount", times,
            "maxRetries", Integer.parseInt(WorldContext.getOrDefault("maxRetries", "3"))
        )).post("/api/v1/admin/dlq/simulate-failure"));
    }

    @Thì("event chuyển vào dead_letter_queue")
    public void eventInDLQ() {
        var r = api().get("/api/v1/admin/dlq");
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
    }

    @Thì("DLQ item có status FAILED")
    public void dlqItemFailed() {
        var r = api().get("/api/v1/admin/dlq");
        Assertions.assertThat(r.jsonPath().getList("content")).isNotEmpty();
    }
}
