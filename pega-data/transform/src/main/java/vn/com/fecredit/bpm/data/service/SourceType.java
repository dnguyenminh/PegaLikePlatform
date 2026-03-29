package vn.com.fecredit.bpm.data.service;

/**
 * Source type for Data Transform actions.
 * Determines how the source value is interpreted.
 */
public enum SourceType {
    /** A literal/constant value */
    LITERAL,
    /** A property reference (dot-notation, e.g. ".Customer.Name") */
    PROPERTY,
    /** An expression to evaluate */
    EXPRESSION
}
