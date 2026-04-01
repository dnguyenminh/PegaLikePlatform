package vn.com.fecredit.bpm.core.domain;

public record CheckinRequest(
    CheckinDestination destination,
    String rulesetName,
    String rulesetVersion,
    String branchName,
    String comments
) {
    public enum CheckinDestination { RULESET, BRANCH }
}
