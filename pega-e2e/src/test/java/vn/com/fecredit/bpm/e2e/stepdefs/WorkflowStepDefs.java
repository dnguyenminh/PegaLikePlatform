package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import org.assertj.core.api.Assertions;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;

public class WorkflowStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait driverWait() { return new WebDriverWait(driver(), Duration.ofSeconds(10)); }

    @Cho("tôi đang ở trang workflow")
    public void onWorkflowPage() {
        driver().get(DriverConfig.APP_URL + "/studio/flows");
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(20));
        By title = By.xpath("//*[contains(normalize-space(),'Flows')]");
        longWait.until(ExpectedConditions.visibilityOfElementLocated(title));
    }
}
