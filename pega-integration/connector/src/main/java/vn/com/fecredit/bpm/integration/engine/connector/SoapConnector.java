package vn.com.fecredit.bpm.integration.engine.connector;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.concurrent.Executors;

/**
 * SOAP Connector — HTTP POST with text/xml content type.
 */
@Component
public class SoapConnector {

    private static final Logger log = LoggerFactory.getLogger(SoapConnector.class);

    private final HttpClient httpClient;

    public SoapConnector() {
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .executor(Executors.newVirtualThreadPerTaskExecutor())
                .build();
    }

    public Map<String, Object> execute(ConnectorDefinition connector,
                                       String soapAction,
                                       Map<String, Object> inputData) {
        try {
            String url = connector.getBaseUrl();
            if (connector.getRequestPath() != null) url += connector.getRequestPath();

            String soapBody = buildSoapEnvelope(connector, inputData);

            var requestBuilder = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofMillis(connector.getReadTimeoutMs()))
                    .header("Content-Type", "text/xml; charset=utf-8")
                    .header("SOAPAction", soapAction != null ? soapAction : "")
                    .POST(HttpRequest.BodyPublishers.ofString(soapBody));

            var response = httpClient.send(requestBuilder.build(),
                    HttpResponse.BodyHandlers.ofString());

            Map<String, Object> result = new LinkedHashMap<>();
            result.put("statusCode", response.statusCode());
            result.put("success", response.statusCode() == 200);
            result.put("rawXml", response.body());
            result.put("connector", connector.getName());
            return result;

        } catch (Exception e) {
            log.error("SOAP connector error [{}]: {}", connector.getName(), e.getMessage());
            return Map.of("success", false, "error", e.getMessage());
        }
    }

    private String buildSoapEnvelope(ConnectorDefinition connector, Map<String, Object> inputData) {
        if (connector.getRequestBodyTemplateJson() != null) {
            return connector.getRequestBodyTemplateJson();
        }
        // Build minimal SOAP envelope from inputData
        var sb = new StringBuilder();
        sb.append("<?xml version=\"1.0\" encoding=\"UTF-8\"?>");
        sb.append("<soapenv:Envelope xmlns:soapenv=\"http://schemas.xmlsoap.org/soap/envelope/\">");
        sb.append("<soapenv:Body>");
        if (inputData != null) {
            inputData.forEach((k, v) ->
                    sb.append("<").append(k).append(">").append(v).append("</").append(k).append(">"));
        }
        sb.append("</soapenv:Body></soapenv:Envelope>");
        return sb.toString();
    }
}
