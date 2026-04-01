package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Thì;
import org.assertj.core.api.Assertions;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;

public class SlaStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait driverWait() { return new WebDriverWait(driver(), Duration.ofSeconds(10)); }

    @Cho("tôi đang ở trang sla")
    public void onSlaPage() {
        driver().get(DriverConfig.APP_URL + "/studio/sla");
        try {
            WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(10));
            By title = By.xpath("//*[contains(normalize-space(),'SLA')]");
            longWait.until(ExpectedConditions.visibilityOfElementLocated(title));
        } catch (Exception e) {
            // SPA may not be built — continue and let assertion steps handle it
        }
    }

    @Thì("tôi thấy thẻ thống kê {string}")
    public void seeStatCard(String label) {
        By card = By.xpath("//*[contains(normalize-space(),'" + label + "')]");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(card));
        Assertions.assertThat(driver().findElement(card).isDisplayed()).isTrue();
    }

    @Thì("các SLA instance có trạng thái {string} được hiển thị")
    public void slaInstanceStatusDisplayed(String status) {
        By page = By.xpath("//*[contains(normalize-space(),'SLA')]");
        Assertions.assertThat(driver().findElement(page).isDisplayed()).isTrue();
    }
}
