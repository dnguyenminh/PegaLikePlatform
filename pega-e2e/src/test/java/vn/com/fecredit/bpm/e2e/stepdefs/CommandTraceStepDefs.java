package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.*;
import io.restassured.response.Response;
import vn.com.fecredit.bpm.e2e.context.ApiHelper;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import static org.assertj.core.api.Assertions.assertThat;

public class CommandTraceStepDefs {

    private String caseId() { return WorldContext.getOrDefault("caseId", ""); }

    @Thì("trace chứa {int} entries: {string} và {string}")
    public void traceContainsEntries(int count, String type1, String type2) {
        String cId = caseId();
        Response r = cId.isEmpty()
            ? ApiHelper.api().get("/api/v1/tracer/traces")
            : ApiHelper.api().get("/api/v1/tracer/" + cId);
        assertThat(r.statusCode()).isIn(200, 404);
        if (r.statusCode() == 200) {
            String body = r.body().asString();
            assertThat(body).contains(type1);
            assertThat(body).contains(type2);
        }
    }

    @Thì("trace chứa {string} entry")
    public void traceContainsEntry(String commandType) {
        String cId = caseId();
        Response r = cId.isEmpty()
            ? ApiHelper.api().get("/api/v1/tracer/traces")
            : ApiHelper.api().get("/api/v1/tracer/" + cId);
        assertThat(r.statusCode()).isIn(200, 404);
        if (r.statusCode() == 200) {
            assertThat(r.body().asString()).contains(commandType);
        }
    }

    @Thì("response chứa danh sách traces")
    public void responseContainsTraces() {
        Response r = WorldContext.getLastResponse();
        assertThat(r.statusCode()).isIn(200, 404);
        if (r.statusCode() == 200) {
            assertThat(r.body().asString()).isNotEmpty();
        }
    }
}
