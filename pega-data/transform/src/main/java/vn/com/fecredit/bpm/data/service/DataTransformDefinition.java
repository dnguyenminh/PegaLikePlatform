package vn.com.fecredit.bpm.data.service;

import java.util.List;

/**
 * Definition of a Data Transform rule (Rule-Declare-Expressions).
 * Parsed from the JSONB content of a Rule entity.
 *
 * @param name      the Data Transform rule name
 * @param appliesTo the class this transform applies to
 * @param actions   ordered list of transform actions to execute sequentially
 */
public record DataTransformDefinition(
        String name,
        String appliesTo,
        List<DataTransformAction> actions
) {}
