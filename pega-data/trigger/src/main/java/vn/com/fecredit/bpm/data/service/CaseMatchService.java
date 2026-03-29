package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;

import java.util.List;

/**
 * Service for detecting duplicate Cases using CaseMatch rules (Rule-Declare-CaseMatch).
 * <p>
 * A CaseMatch definition specifies:
 * <ul>
 *   <li><b>mustMatch</b>: properties that must match exactly (all must match or case is skipped)</li>
 *   <li><b>weightedMatch</b>: properties with weighted scoring (property, weight, operator)</li>
 *   <li><b>threshold</b>: minimum score (0-100) for considering a match</li>
 * </ul>
 *
 * @see CaseMatchDefinition
 * @see CaseMatchResult
 */
public interface CaseMatchService {

    /**
     * Find duplicate cases by comparing incoming case data against existing cases.
     * <p>
     * Algorithm:
     * <ol>
     *   <li>Resolve CaseMatch definition from rules table for the given className</li>
     *   <li>For each existing case, check mustMatch properties — skip if any don't match</li>
     *   <li>Compute weighted score based on operator match for weightedMatch properties</li>
     *   <li>Normalize score to 0-100</li>
     *   <li>Return cases with score &gt;= threshold, sorted by matchScore descending</li>
     * </ol>
     *
     * @param className     the class context (e.g. "Work-Loan")
     * @param caseData      the incoming case data to check for duplicates (JsonNode)
     * @param existingCases list of existing case data entries to compare against (each entry has "caseId" + data fields)
     * @return list of matching cases with scores, sorted by matchScore descending
     */
    List<CaseMatchResult> findDuplicates(String className, JsonNode caseData, List<JsonNode> existingCases);
}
