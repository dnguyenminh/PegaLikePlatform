package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import org.assertj.core.api.Assertions;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;

public class NavigationStepDefs {

    private WebDriver driver() { return WorldContext.getDriver(); }
    private WebDriverWait driverWait() { return new WebDriverWait(driver(), Duration.ofSeconds(10)); }

    @Thì("tôi thấy trang dashboard")
    public void seeDashboard() {
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(20));
        // Studio portal shows "Welcome to STUDIO Portal" or sidebar with Dashboard link
        By indicator = By.xpath(
            "//*[contains(normalize-space(),'Welcome') or contains(normalize-space(),'Dashboard') or contains(normalize-space(),'BPM Platform')]");
        longWait.until(ExpectedConditions.visibilityOfElementLocated(indicator));
        Assertions.assertThat(driver().findElement(indicator).isDisplayed()).isTrue();
    }

    @Thì("sidebar hiển thị link {string}")
    public void sidebarShowsLink(String label) {
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(20));
        By link = By.xpath(
            "//a[.//span[normalize-space()='" + label + "']] | " +
            "//a[normalize-space()='" + label + "'] | " +
            "//nav//*[contains(normalize-space(),'" + label + "')]");
        longWait.until(ExpectedConditions.visibilityOfElementLocated(link));
        Assertions.assertThat(driver().findElement(link).isDisplayed()).isTrue();
    }

    @Thì("dashboard hiển thị các module cards")
    public void dashboardShowsModuleCards() {
        // On studio portal, the sidebar itself shows module nav items as "cards"
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(20));
        By navItems = By.xpath("//nav//a");
        longWait.until(ExpectedConditions.visibilityOfElementLocated(navItems));
        Assertions.assertThat(driver().findElements(navItems).size()).isGreaterThan(1);
    }

    @Thì("sidebar đang ở trạng thái mở rộng")
    public void sidebarIsExpanded() {
        // When expanded, the collapse button (←) with title "Thu gọn" is visible
        By collapseBtn = By.xpath("//button[@title='Thu gọn']");
        driverWait().until(ExpectedConditions.visibilityOfElementLocated(collapseBtn));
        Assertions.assertThat(driver().findElement(collapseBtn).isDisplayed()).isTrue();
    }

    @Khi("tôi nhấn nút thu gọn sidebar")
    public void clickCollapseSidebar() {
        By btn = By.xpath("//button[@title='Thu gọn']");
        driverWait().until(ExpectedConditions.elementToBeClickable(btn));
        driver().findElement(btn).click();
        try { Thread.sleep(1000); } catch (InterruptedException ignored) {}
    }

    @Thì("sidebar đang ở trạng thái thu gọn")
    public void sidebarIsCollapsed() {
        // After collapse, button title changes to "Mở rộng" and text changes to "→"
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(15));
        By expandBtn = By.xpath("//button[@title='Mở rộng'] | //button[contains(@aria-label,'Expand')]");
        longWait.until(ExpectedConditions.presenceOfElementLocated(expandBtn));
        Assertions.assertThat(driver().findElement(expandBtn)).isNotNull();
    }

    @Khi("tôi nhấn nút mở rộng sidebar")
    public void clickExpandSidebar() {
        By btn = By.xpath("//button[@title='Mở rộng'] | //button[contains(@aria-label,'Expand')]");
        WebDriverWait longWait = new WebDriverWait(driver(), Duration.ofSeconds(15));
        longWait.until(ExpectedConditions.presenceOfElementLocated(btn));
        // Use JavaScript click to avoid element not clickable issues
        org.openqa.selenium.WebElement el = driver().findElement(btn);
        ((org.openqa.selenium.JavascriptExecutor) driver()).executeScript("arguments[0].click();", el);
        try { Thread.sleep(500); } catch (InterruptedException ignored) {}
    }

    @Khi("tôi nhấn link {string} trên sidebar")
    public void clickSidebarLink(String label) {
        By link = By.xpath(
            "//a[.//span[normalize-space()='" + label + "']] | " +
            "//a[normalize-space()='" + label + "'] | " +
            "//nav//a[contains(normalize-space(),'" + label + "')]");
        driverWait().until(ExpectedConditions.elementToBeClickable(link));
        driver().findElement(link).click();
        try { Thread.sleep(2000); } catch (InterruptedException ignored) {}
    }
}
