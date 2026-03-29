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

public class CaseStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait driverWait() { return new WebDriverWait(driver(), Duration.ofSeconds(10)); }

    @Cho("tôi đang ở trang cases")
    public void onCasesPage() {
        driver().get(DriverConfig.APP_URL + "/studio/cases");
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(20));
        By title = By.xpath("//*[contains(normalize-space(),'Case Types')]");
        longWait.until(ExpectedConditions.visibilityOfElementLocated(title));
    }

    @Thì("danh sách cases được hiển thị")
    public void caseListDisplayed() {
        // Case Types page shows cards with cursor:pointer
        By container = By.xpath("//div[contains(@style,'cursor')]");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(container));
        Assertions.assertThat(driver().findElement(container).isDisplayed()).isTrue();
    }

    @Thì("tôi thấy trang danh sách cases")
    public void seeCaseListPage() {
        By title = By.xpath("//*[contains(normalize-space(),'Case Types')]");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(title));
        Assertions.assertThat(driver().findElement(title).isDisplayed()).isTrue();
    }
}
