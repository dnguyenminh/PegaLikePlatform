package vn.com.fecredit.bpm.data.service;

import java.util.List;

/**
 * Definition for a CaseMatch rule (Rule-Declare-CaseMatch).
 * Describes how to detect duplicate Cases based on property matching.
 *
 * @param name                 rule name
 * @param appliesTo            class this rule applies to (e.g. "Work-Loan")
 * @param mustMatchProperties  properties that must match exactly (all must match or case is skipped)
 * @param weightedMatches      weighted scoring criteria for fuzzy matching
 * @param threshold            score threshold (0-100) for considering a match
 */
public record CaseMatchDefinition(
        String name,
        String appliesTo,
        List<String> mustMatchProperties,
        List<WeightedMatch> weightedMatches,
        int threshold
) {}
