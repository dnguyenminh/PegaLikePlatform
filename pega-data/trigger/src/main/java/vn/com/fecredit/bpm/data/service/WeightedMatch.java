package vn.com.fecredit.bpm.data.service;

/**
 * A weighted match criterion for CaseMatch duplicate detection.
 *
 * @param property the property path to compare (dot-notation, e.g. "Customer.Name")
 * @param weight   the weight of this criterion (positive integer)
 * @param operator the comparison operator to use
 */
public record WeightedMatch(
        String property,
        int weight,
        MatchOperator operator
) {}
