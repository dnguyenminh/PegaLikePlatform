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

public class DecisionStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait driverWait() { return new WebDriverWait(driver(), Duration.ofSeconds(10)); }

    @Cho("tôi đang ở trang rules")
    public void onRulesPage() {
        driver().get(DriverConfig.APP_URL + "/studio/decisions");
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(20));
        By title = By.xpath("//*[contains(normalize-space(),'Business Rules')]");
        longWait.until(ExpectedConditions.visibilityOfElementLocated(title));
    }

    @Thì("tôi thấy card {string}")
    public void seeCard(String cardTitle) {
        By card = By.xpath("//*[contains(normalize-space(),'" + cardTitle + "')]");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(card));
        Assertions.assertThat(driver().findElement(card).isDisplayed()).isTrue();
    }

    @Khi("tôi nhấn card {string}")
    public void clickCard(String cardTitle) {
        // Click the card on the page content area (not sidebar nav items)
        By card = By.xpath("//main//*[contains(normalize-space(),'" + cardTitle + "')]/ancestor-or-self::div[contains(@style,'cursor')]");
        driverWait().until(ExpectedConditions.elementToBeClickable(card));
        driver().findElement(card).click();
        try { Thread.sleep(2000); } catch (InterruptedException ignored) {}
    }
}
