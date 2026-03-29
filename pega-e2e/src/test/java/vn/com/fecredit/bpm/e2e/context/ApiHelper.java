package vn.com.fecredit.bpm.e2e.context;

import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;

import java.util.Map;

/**
 * Shared API helper that handles JWT authentication for all E2E API calls.
 */
public final class ApiHelper {

    private static final ThreadLocal<String> JWT_TOKEN = new ThreadLocal<>();

    private ApiHelper() {}

    /** Get an authenticated RequestSpecification. Logs in automatically if needed. */
    public static RequestSpecification api() {
        String token = JWT_TOKEN.get();
        if (token == null) {
            token = login(DriverConfig.APP_USERNAME, DriverConfig.APP_PASSWORD);
            JWT_TOKEN.set(token);
            System.out.println("[ApiHelper] Logged in, token length: " + token.length());
        }
        return RestAssured.given()
            .baseUri(DriverConfig.APP_URL)
            .contentType(ContentType.JSON)
            .accept(ContentType.JSON)
            .header("Authorization", "Bearer " + token)
            .log().method().log().uri();
    }

    /** Get unauthenticated RequestSpecification (for testing 401 scenarios). */
    public static RequestSpecification apiNoAuth() {
        return RestAssured.given()
            .baseUri(DriverConfig.APP_URL)
            .contentType(ContentType.JSON)
            .accept(ContentType.JSON);
    }

    /** Login and return JWT token. */
    public static String login(String username, String password) {
        Response resp = RestAssured.given()
            .baseUri(DriverConfig.APP_URL)
            .contentType(ContentType.JSON)
            .body(Map.of("username", username, "password", password))
            .post("/api/v1/auth/login");
        if (resp.statusCode() == 200) {
            return resp.jsonPath().getString("token");
        }
        throw new RuntimeException("Login failed: " + resp.statusCode() + " " + resp.body().asString());
    }

    /** Clear cached token (call in @After hook). */
    public static void clearToken() {
        JWT_TOKEN.remove();
    }
}
