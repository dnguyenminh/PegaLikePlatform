package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import net.serenitybdd.screenplay.Actor;
import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.abilities.BrowseTheWeb;
import org.openqa.selenium.JavascriptExecutor;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;

/**
 * Injects Zustand auth state directly into localStorage,
 * bypassing the login UI for test setup speed.
 */
public class InjectAuthState implements Task {

    private final String username;
    private final String role;

    private InjectAuthState(String username, String role) {
        this.username = username;
        this.role = role;
    }

    public static InjectAuthState forUser(String username) {
        return new InjectAuthState(username, "ADMIN");
    }

    public static InjectAuthState forUser(String username, String role) {
        return new InjectAuthState(username, role);
    }

    @Override
    public <T extends Actor> void performAs(T actor) {
        JavascriptExecutor js = (JavascriptExecutor) BrowseTheWeb.as(actor).getDriver();

        // Build Zustand persist state matching authStore.js structure
        String authState = """
            {
              "state": {
                "token": "test-token-injected",
                "refreshToken": "test-refresh-token",
                "user": {
                  "username": "%s",
                  "role": "%s",
                  "id": "test-user-id"
                },
                "tenantId": "default",
                "isAuthenticated": true
              },
              "version": 0
            }
            """.formatted(username, role);

        js.executeScript(
            "window.localStorage.setItem(arguments[0], arguments[1]);",
            DriverConfig.AUTH_STORAGE_KEY,
            authState
        );

        // Reload so React picks up the persisted state
        js.executeScript("window.location.reload();");
    }
}
