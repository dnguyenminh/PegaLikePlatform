package vn.com.fecredit.bpm.e2e.screenplay.questions;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Screenplay Question: Read the Stages Path (chevron stepper) from Case Worker UI.
 */
public class TheStagesPath {

    public static List<String> stageNames() {
        WebDriver driver = WorldContext.getDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        By stagesPath = By.xpath("//*[contains(@class,'stages-path') or contains(@class,'stage-chevron')]//span");
        wait.until(ExpectedConditions.visibilityOfElementLocated(stagesPath));

        return driver.findElements(stagesPath).stream()
            .map(WebElement::getText)
            .collect(Collectors.toList());
    }

    public static String currentStage() {
        WebDriver driver = WorldContext.getDriver();
        By current = By.xpath("//*[contains(@class,'stage-current')]//span | //*[@aria-current='step']//span");
        try {
            return driver.findElement(current).getText();
        } catch (Exception e) {
            return "";
        }
    }
}
