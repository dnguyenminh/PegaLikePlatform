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

public class AuthStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait driverWait() { return new WebDriverWait(driver(), Duration.ofSeconds(10)); }

    @Cho("tôi đang ở trang đăng nhập")
    public void onLoginPage() {
        driver().get(DriverConfig.APP_URL + "/login");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(
            By.xpath("//input[@placeholder='Username']")));
    }

    @Cho("tôi chưa đăng nhập")
    public void notLoggedIn() {
        driver().manage().deleteAllCookies();
        ((org.openqa.selenium.JavascriptExecutor) driver()).executeScript("window.localStorage.clear();");
    }

    @Khi("tôi nhập username {string}")
    public void enterUsername(String username) {
        driver().findElement(By.xpath("//input[@placeholder='Username']")).sendKeys(username);
    }

    @Khi("tôi nhập password {string}")
    public void enterPassword(String password) {
        driver().findElement(By.xpath("//input[@placeholder='Password']")).sendKeys(password);
    }

    @Thì("tôi được chuyển đến trang dashboard")
    public void redirectedToDashboard() {
        driverWait().until(ExpectedConditions.not(
            ExpectedConditions.urlContains("/login")));
        Assertions.assertThat(driver().getCurrentUrl()).doesNotContain("/login");
    }

    @Thì("tôi thấy thông báo lỗi đăng nhập")
    public void seeLoginError() {
        By errorLocator = By.xpath(
            "//p[contains(@style,'f87171') or contains(@style,'rgb(248, 113, 113)')] | " +
            "//*[contains(@class,'error')] | //*[@role='alert'] | " +
            "//*[contains(text(),'Invalid') or contains(text(),'sai') or contains(text(),'thất bại')]");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(errorLocator));
        Assertions.assertThat(driver().findElement(errorLocator).isDisplayed()).isTrue();
    }

    @Thì("tôi được chuyển hướng về trang đăng nhập")
    public void redirectedToLogin() {
        driverWait().until(ExpectedConditions.urlContains("/login"));
        Assertions.assertThat(driver().getCurrentUrl()).contains("/login");
    }

    @Khi("tôi nhấn nút đăng xuất")
    public void clickLogout() {
        // Open user menu dropdown first
        By userBtn = By.xpath("//button[contains(@aria-label,'User menu')]");
        driverWait().until(ExpectedConditions.elementToBeClickable(userBtn));
        driver().findElement(userBtn).click();
        try { Thread.sleep(300); } catch (InterruptedException ignored) {}
        // Click Logout in dropdown
        By logoutBtn = By.xpath("//button[.//span[contains(text(),'Logout')]]");
        driverWait().until(ExpectedConditions.elementToBeClickable(logoutBtn));
        driver().findElement(logoutBtn).click();
    }

    @Thì("kết quả đăng nhập là {string}")
    public void loginResult(String result) {
        try { Thread.sleep(1000); } catch (InterruptedException ignored) {}
        if ("success".equals(result)) {
            Assertions.assertThat(driver().getCurrentUrl()).doesNotContain("/login");
        } else {
            boolean onLogin = driver().getCurrentUrl().contains("/login");
            boolean hasError = !driver().findElements(
                By.xpath("//p[contains(@style,'f87171')] | //*[contains(@class,'error')] | //*[@role='alert']")).isEmpty();
            Assertions.assertThat(onLogin || hasError).isTrue();
        }
    }
}
