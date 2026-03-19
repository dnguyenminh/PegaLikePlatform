package com.antigravity.pega.e2e.stepdefinitions;

import io.cucumber.spring.CucumberContextConfiguration;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import com.antigravity.pega.PegaBpmBackendApplication;

@CucumberContextConfiguration
@SpringBootTest(classes = PegaBpmBackendApplication.class, webEnvironment = SpringBootTest.WebEnvironment.DEFINED_PORT)
@ActiveProfiles("test")
public class CucumberSpringConfiguration {
}
