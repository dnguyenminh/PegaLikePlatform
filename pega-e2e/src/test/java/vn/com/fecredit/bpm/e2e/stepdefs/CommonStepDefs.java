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

public class CommonStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait driverWait() { return new WebDriverWait(driver(), Duration.ofSeconds(10)); }

    @Cho("tôi đã đăng nhập với tài khoản {string} và mật khẩu {string}")
    public void loggedInAs(String username, String password) {
        driver().get(DriverConfig.APP_URL + "/login");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(
            By.xpath("//input[@placeholder='Username']")));
        driver().findElement(By.xpath("//input[@placeholder='Username']")).sendKeys(username);
        driver().findElement(By.xpath("//input[@placeholder='Password']")).sendKeys(password);
        driver().findElement(By.xpath("//button[contains(normalize-space(),'Đăng nhập')]")).click();
        driverWait().until(ExpectedConditions.not(ExpectedConditions.urlContains("/login")));
        try { Thread.sleep(1500); } catch (InterruptedException ignored) {}
    }

    @Khi("tôi truy cập trực tiếp đường dẫn {string}")
    public void navigateToPath(String path) {
        driver().get(DriverConfig.APP_URL + path);
    }

    @Thì("URL hiện tại chứa {string}")
    public void urlContains(String fragment) {
        driverWait().until(ExpectedConditions.urlContains(fragment));
        Assertions.assertThat(driver().getCurrentUrl()).contains(fragment);
    }

    @Thì("tôi thấy tiêu đề {string}")
    public void seeHeading(String text) {
        // Broad match: any element whose direct text or full text contains the heading
        By locator = By.xpath(
            "//*[self::h1 or self::h2 or self::h3 or self::h4 or self::div or self::span]" +
            "[normalize-space()='" + text + "']");
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(20));
        longWait.until(ExpectedConditions.visibilityOfElementLocated(locator));
        Assertions.assertThat(driver().findElement(locator).isDisplayed()).isTrue();
    }

    @Thì("tôi thấy nút {string}")
    public void seeButton(String label) {
        By locator = By.xpath("//button[contains(normalize-space(),'" + label + "')]");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(locator));
        Assertions.assertThat(driver().findElement(locator).isDisplayed()).isTrue();
    }

    @Khi("tôi nhấn nút {string}")
    public void clickButton(String label) {
        By locator = By.xpath("//button[contains(normalize-space(),'" + label + "')]");
        driverWait().until(ExpectedConditions.elementToBeClickable(locator));
        driver().findElement(locator).click();
    }

    @Thì("tôi thấy section {string}")
    public void seeSection(String text) {
        By locator = By.xpath("//*[contains(normalize-space(),'" + text + "')]");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(locator));
        Assertions.assertThat(driver().findElement(locator).isDisplayed()).isTrue();
    }

    @Thì("URL không chứa {string}")
    public void urlNotContains(String fragment) {
        try { Thread.sleep(300); } catch (InterruptedException ignored) {}
        Assertions.assertThat(driver().getCurrentUrl()).doesNotContain(fragment);
    }

    @Thì("response status là {int}")
    public void responseStatusIs(int status) {
        var resp = WorldContext.getLastResponse();
        Assertions.assertThat(resp).isNotNull();
        Assertions.assertThat(resp.statusCode()).isEqualTo(status);
    }
}
