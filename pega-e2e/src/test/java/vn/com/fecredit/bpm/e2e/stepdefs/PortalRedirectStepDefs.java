package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Thì;
import org.assertj.core.api.Assertions;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;

public class PortalRedirectStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait longWait() { return new WebDriverWait(driver(), Duration.ofSeconds(20)); }

    @Thì("tôi thấy giao diện Studio portal")
    public void seeStudioPortal() {
        // Studio portal shows designer tools in the nav/sidebar
        By studioIndicator = By.xpath(
            "//*[contains(normalize-space(),'Flow Designer') or " +
            "contains(normalize-space(),'Decision Table') or " +
            "contains(normalize-space(),'Studio') or " +
            "contains(normalize-space(),'Designer')]");
        longWait().until(ExpectedConditions.visibilityOfElementLocated(studioIndicator));
        Assertions.assertThat(driver().findElement(studioIndicator).isDisplayed()).isTrue();
        // Confirm URL is under /studio
        Assertions.assertThat(driver().getCurrentUrl()).contains("/studio");
    }

    @Thì("tôi thấy giao diện Operator portal")
    public void seeOperatorPortal() {
        // Operator portal shows worklist / case management items
        By operatorIndicator = By.xpath(
            "//*[contains(normalize-space(),'Worklist') or " +
            "contains(normalize-space(),'Cases') or " +
            "contains(normalize-space(),'Portal') or " +
            "contains(normalize-space(),'Danh sách công việc')]");
        longWait().until(ExpectedConditions.visibilityOfElementLocated(operatorIndicator));
        Assertions.assertThat(driver().findElement(operatorIndicator).isDisplayed()).isTrue();
        // Confirm URL is under /portal
        Assertions.assertThat(driver().getCurrentUrl()).contains("/portal");
    }

    @Thì("tôi bị chuyển hướng về portal của mình")
    public void redirectedToOwnPortal() {
        // Should NOT stay on /studio — must redirect away
        longWait().until(ExpectedConditions.not(
            ExpectedConditions.urlContains("/studio")));
        Assertions.assertThat(driver().getCurrentUrl()).doesNotContain("/studio");
    }

    @Thì("URL hiện tại chứa {string} hoặc {string}")
    public void urlContainsEither(String s1, String s2) {
        try { Thread.sleep(3000); } catch (InterruptedException ignored) {}
        String url = driver().getCurrentUrl();
        Assertions.assertThat(url.contains(s1) || url.contains(s2))
            .as("URL should contain '%s' or '%s' but was '%s'", s1, s2, url)
            .isTrue();
    }
}
