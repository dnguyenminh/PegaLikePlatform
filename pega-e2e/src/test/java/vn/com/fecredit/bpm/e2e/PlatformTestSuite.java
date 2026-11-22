package vn.com.fecredit.bpm.e2e;

import org.junit.platform.suite.api.*;
import static io.cucumber.junit.platform.engine.Constants.*;

/** Notification, reporting, agentic, devops, DX API, monitoring, shell, background */
@Suite
@IncludeEngines("cucumber")
@SelectClasspathResource("features/notification")
@SelectClasspathResource("features/reporting")
@SelectClasspathResource("features/agentic")
@SelectClasspathResource("features/devops")
@SelectClasspathResource("features/dx")
@SelectClasspathResource("features/monitoring")
@SelectClasspathResource("features/shell")
@SelectClasspathResource("features/background")
@ConfigurationParameter(key = PLUGIN_PROPERTY_NAME, value = "net.serenitybdd.cucumber.core.plugin.SerenityReporterParallel")
@ConfigurationParameter(key = GLUE_PROPERTY_NAME, value = "vn.com.fecredit.bpm.e2e")
public class PlatformTestSuite {}
