package vn.com.fecredit.bpm.e2e.context;

import io.restassured.response.Response;
import org.openqa.selenium.WebDriver;

/**
 * Thread-local context shared between Cucumber hooks and step definitions.
 */
public final class WorldContext {

    private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();
    private static final ThreadLocal<Response> LAST_RESPONSE = new ThreadLocal<>();
    private static final ThreadLocal<java.util.Map<String, String>> STORE = ThreadLocal.withInitial(java.util.HashMap::new);

    private WorldContext() {}

    public static void setDriver(WebDriver d) { DRIVER.set(d); }
    public static WebDriver getDriver()       { return DRIVER.get(); }

    public static void setLastResponse(Response r) { LAST_RESPONSE.set(r); }
    public static Response getLastResponse()       { return LAST_RESPONSE.get(); }

    /** Store arbitrary key-value pairs shared across steps (caseId, ruleId, etc.) */
    public static void put(String key, String value) { STORE.get().put(key, value); }
    public static String get(String key) { return STORE.get().get(key); }
    public static String getOrDefault(String key, String def) { return STORE.get().getOrDefault(key, def); }

    public static void clear() {
        DRIVER.remove();
        LAST_RESPONSE.remove();
        STORE.remove();
    }
}
