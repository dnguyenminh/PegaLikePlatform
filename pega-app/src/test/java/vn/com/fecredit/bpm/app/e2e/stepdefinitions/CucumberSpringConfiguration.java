package vn.com.fecredit.bpm.app.e2e.stepdefinitions;

import io.cucumber.spring.CucumberContextConfiguration;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import vn.com.fecredit.bpm.app.PegaBpmBackendApplication;

@CucumberContextConfiguration
@SpringBootTest(classes = PegaBpmBackendApplication.class, webEnvironment = SpringBootTest.WebEnvironment.DEFINED_PORT)
@ActiveProfiles("test")
public class CucumberSpringConfiguration {
}
