package vn.com.fecredit.bpm.e2e;

import org.junit.platform.suite.api.*;
import static io.cucumber.junit.platform.engine.Constants.*;

/** Decision table, decision tree, when rule */
@Suite
@IncludeEngines("cucumber")
@SelectClasspathResource("features/decision")
@ConfigurationParameter(key = PLUGIN_PROPERTY_NAME, value = "net.serenitybdd.cucumber.core.plugin.SerenityReporterParallel")
@ConfigurationParameter(key = GLUE_PROPERTY_NAME, value = "vn.com.fecredit.bpm.e2e")
public class DecisionTestSuite {}
