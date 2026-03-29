package vn.com.fecredit.bpm.e2e.screenplay.questions;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Screenplay Question: Read the Summary Panel (left column) from Case Worker UI.
 */
public class TheSummaryPanel {

    public static Map<String, String> values() {
        WebDriver driver = WorldContext.getDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        By panel = By.xpath("//*[contains(@class,'summary-panel') or contains(@class,'summary')]");
        wait.until(ExpectedConditions.visibilityOfElementLocated(panel));

        Map<String, String> result = new LinkedHashMap<>();
        List<WebElement> items = driver.findElements(
            By.xpath("//*[contains(@class,'summary')]//dt | //*[contains(@class,'summary')]//label"));
        List<WebElement> vals = driver.findElements(
            By.xpath("//*[contains(@class,'summary')]//dd | //*[contains(@class,'summary')]//span[contains(@class,'value')]"));

        for (int i = 0; i < Math.min(items.size(), vals.size()); i++) {
            result.put(items.get(i).getText().trim(), vals.get(i).getText().trim());
        }
        return result;
    }
}
