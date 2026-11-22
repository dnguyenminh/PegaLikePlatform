package vn.com.fecredit.bpm.e2e;

import org.junit.platform.suite.api.*;
import static io.cucumber.junit.platform.engine.Constants.*;

/** Rule-Service-* types: REST, SOAP, JMS, MQ, File, Email, etc. (9 features) */
@Suite
@IncludeEngines("cucumber")
@SelectClasspathResource("features/cross-rule-per-spec/service")
@ConfigurationParameter(key = PLUGIN_PROPERTY_NAME, value = "net.serenitybdd.cucumber.core.plugin.SerenityReporterParallel")
@ConfigurationParameter(key = GLUE_PROPERTY_NAME, value = "vn.com.fecredit.bpm.e2e")
public class RuleServiceTestSuite {}
