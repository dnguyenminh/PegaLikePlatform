package vn.com.fecredit.bpm.e2e;

import org.junit.platform.suite.api.*;
import static io.cucumber.junit.platform.engine.Constants.*;

/** Smaller rule groups: UI, HTML, Security, Router, Map, Parse, File, Async, Agentic,
    Circumstance, Deployment, Ruleset, RuleTest, Application, Navigation (39 features total) */
@Suite
@IncludeEngines("cucumber")
@SelectClasspathResource("features/cross-rule-per-spec/ui")
@SelectClasspathResource("features/cross-rule-per-spec/html")
@SelectClasspathResource("features/cross-rule-per-spec/security")
@SelectClasspathResource("features/cross-rule-per-spec/router")
@SelectClasspathResource("features/cross-rule-per-spec/map")
@SelectClasspathResource("features/cross-rule-per-spec/parse")
@SelectClasspathResource("features/cross-rule-per-spec/file")
@SelectClasspathResource("features/cross-rule-per-spec/async")
@SelectClasspathResource("features/cross-rule-per-spec/agentic")
@SelectClasspathResource("features/cross-rule-per-spec/circumstance")
@SelectClasspathResource("features/cross-rule-per-spec/deployment")
@SelectClasspathResource("features/cross-rule-per-spec/ruleset")
@SelectClasspathResource("features/cross-rule-per-spec/ruletest")
@SelectClasspathResource("features/cross-rule-per-spec/application")
@SelectClasspathResource("features/cross-rule-per-spec/navigation")
@ConfigurationParameter(key = PLUGIN_PROPERTY_NAME, value = "net.serenitybdd.cucumber.core.plugin.SerenityReporterParallel")
@ConfigurationParameter(key = GLUE_PROPERTY_NAME, value = "vn.com.fecredit.bpm.e2e")
public class RuleMiscTestSuite {}
