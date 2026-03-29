package vn.com.fecredit.bpm.data.service;

import java.util.List;

/**
 * Result of a CaseMatch duplicate detection for a single existing case.
 *
 * @param caseId            the ID of the matching existing case
 * @param matchScore        the computed match score (0-100)
 * @param matchedProperties list of property names that matched
 */
public record CaseMatchResult(
        String caseId,
        int matchScore,
        List<String> matchedProperties
) {}
