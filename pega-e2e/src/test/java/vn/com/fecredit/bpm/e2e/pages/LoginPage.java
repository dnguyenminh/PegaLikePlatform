package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;

public class LoginPage extends PageObject {

    private static final By USERNAME_INPUT = By.xpath("//input[@placeholder='Username']");
    private static final By PASSWORD_INPUT = By.xpath("//input[@placeholder='Password']");
    private static final By SUBMIT_BUTTON  = By.xpath("//button[normalize-space()='Đăng nhập']");
    private static final By ERROR_MESSAGE  = By.xpath("//p[contains(@style,'color: rgb(248, 113, 113)') or contains(@style,'#f87171')]");
    private static final By LOADING_BUTTON = By.xpath("//button[normalize-space()='Đang đăng nhập...']");

    public void enterUsername(String username) {
        $(USERNAME_INPUT).clear();
        $(USERNAME_INPUT).sendKeys(username);
    }

    public void enterPassword(String password) {
        $(PASSWORD_INPUT).clear();
        $(PASSWORD_INPUT).sendKeys(password);
    }

    public void clickLogin() {
        $(SUBMIT_BUTTON).click();
    }

    public boolean isErrorDisplayed() {
        return $(ERROR_MESSAGE).isDisplayed();
    }

    public String getErrorMessage() {
        return $(ERROR_MESSAGE).getText();
    }

    public boolean isLoadingDisplayed() {
        return $(LOADING_BUTTON).isPresent();
    }

    public boolean isAt() {
        return getDriver().getCurrentUrl().contains("/login");
    }
}
