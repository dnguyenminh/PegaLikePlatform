package vn.com.fecredit.bpm.core.domain;

public enum EditMode {
    STANDARD,  // Standard checkout — locks rule for others
    PRIVATE,   // Private edit — no lock, personal copy only  
    BRANCH     // Branch checkout — copy to branch ruleset
}
