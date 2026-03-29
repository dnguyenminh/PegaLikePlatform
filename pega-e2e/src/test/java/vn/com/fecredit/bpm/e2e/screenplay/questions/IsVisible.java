package vn.com.fecredit.bpm.e2e.screenplay.questions;

import net.serenitybdd.screenplay.Actor;
import net.serenitybdd.screenplay.Question;
import net.serenitybdd.screenplay.abilities.BrowseTheWeb;
import org.openqa.selenium.By;
import org.openqa.selenium.NoSuchElementException;

public class IsVisible implements Question<Boolean> {

    private final By locator;

    private IsVisible(By locator) {
        this.locator = locator;
    }

    public static IsVisible element(By locator) {
        return new IsVisible(locator);
    }

    public static IsVisible textContaining(String text) {
        return new IsVisible(By.xpath("//*[contains(normalize-space(),'" + text + "')]"));
    }

    @Override
    public Boolean answeredBy(Actor actor) {
        try {
            return BrowseTheWeb.as(actor).getDriver()
                .findElement(locator).isDisplayed();
        } catch (NoSuchElementException e) {
            return false;
        }
    }
}
