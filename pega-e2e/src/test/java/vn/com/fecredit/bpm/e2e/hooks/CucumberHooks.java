package vn.com.fecredit.bpm.e2e.hooks;

import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;

/**
 * Cucumber hooks for WebDriver lifecycle management.
 * Only creates Chrome for @ui/@designer/@operator scenarios.
 * API-only scenarios skip browser setup entirely.
 */
public class CucumberHooks {

    private static final Logger log = LoggerFactory.getLogger(CucumberHooks.class);

    @Before(order = 1)
    public void setUpDriver(Scenario scenario) {
        boolean needsBrowser = scenario.getSourceTagNames().stream()
                .anyMatch(t -> t.equals("@ui") || t.equals("@designer") || t.equals("@operator"));

        if (!needsBrowser) {
            log.debug("Skipping WebDriver for API scenario: {}", scenario.getName());
            return;
        }

        WebDriverManager.chromedriver().setup();

        ChromeOptions options = new ChromeOptions();
        if (!"false".equals(System.getProperty("webdriver.headless", "true"))) {
            options.addArguments("--headless=new");
        }
        options.addArguments("--no-sandbox");
        options.addArguments("--disable-dev-shm-usage");
        options.addArguments("--window-size=1280,800");
        options.addArguments("--disable-gpu");

        WebDriver driver = new ChromeDriver(options);
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(0));
        WorldContext.setDriver(driver);
        log.debug("Chrome WebDriver started for scenario: {}", scenario.getName());
    }

    @After(order = 1)
    public void tearDownDriver(Scenario scenario) {
        WebDriver driver = WorldContext.getDriver();
        if (driver != null) {
            if (scenario.isFailed()) {
                try {
                    byte[] screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES);
                    scenario.attach(screenshot, "image/png", "Screenshot on failure");
                } catch (Exception ignored) {}
            }
            try {
                driver.quit();
            } catch (Exception ignored) {}
        }
        WorldContext.clear();
        vn.com.fecredit.bpm.e2e.context.ApiHelper.clearToken();
    }
}
