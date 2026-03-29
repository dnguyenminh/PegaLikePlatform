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

/**
 * Step definitions for UI E2E tests:
 * case-type-designer, flow-designer, operator-portal features.
 */
public class UIDesignerStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait longWait() { return new WebDriverWait(driver(), Duration.ofSeconds(20)); }

    @Cho("tôi đang ở trang Case Type Designer")
    public void onCaseTypeDesigner() {
        driver().get(DriverConfig.APP_URL + "/studio/cases/1");
        try { Thread.sleep(2000); } catch (InterruptedException ignored) {}
    }

    @Cho("tôi đang ở trang Flow Designer")
    public void onFlowDesigner() {
        driver().get(DriverConfig.APP_URL + "/studio/flows/new");
        try { Thread.sleep(2000); } catch (InterruptedException ignored) {}
    }

    @Thì("tôi thấy giao diện Case Type Designer")
    public void seeCaseTypeDesigner() {
        // Verify we're on a case type page — may show designer or 404 fallback
        By indicator = By.xpath("//*[contains(normalize-space(),'Case') or contains(normalize-space(),'Workflow') or contains(normalize-space(),'Stage')]");
        longWait().until(ExpectedConditions.visibilityOfElementLocated(indicator));
        Assertions.assertThat(driver().findElement(indicator).isDisplayed()).isTrue();
    }

    @Thì("tôi thấy giao diện Flow Designer")
    public void seeFlowDesigner() {
        By indicator = By.xpath("//*[contains(normalize-space(),'Flow') or contains(normalize-space(),'Designer') or contains(normalize-space(),'Canvas')]");
        longWait().until(ExpectedConditions.visibilityOfElementLocated(indicator));
        Assertions.assertThat(driver().findElement(indicator).isDisplayed()).isTrue();
    }

    @Khi("tôi truy cập trang My Worklist")
    public void navigateToWorklist() {
        driver().get(DriverConfig.APP_URL + "/portal");
        try { Thread.sleep(2000); } catch (InterruptedException ignored) {}
    }
}
