package vn.com.fecredit.bpm.core.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "class_rules")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClassRule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String label;

    private String parentClass;

    @Column(nullable = false)
    private String ruleset;

    @Column(nullable = false)
    private String version;

    @Column(nullable = false)
    private String classType; // ABSTRACT or CONCRETE

    private boolean isAbstract;
    
    private String classCategory; // Work, Data, Embed, System
    private String classUsage;    // Task, Component, Template
    
    private String tableName;     // External Mapping
    private String historyClass;  // Linked history class
    
    // Inheritance
    private boolean patternInheritance; // Find by name (Pattern)
    private String directedInheritance; // Explicit parent class

    private boolean isClassGroup;
    private String classGroup; 

    // Primary Keys for Concrete classes
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "class_rule_keys", joinColumns = @JoinColumn(name = "class_rule_id"))
    @Column(name = "key_property")
    @com.fasterxml.jackson.annotation.JsonIgnore
    private java.util.List<String> keys;

    private String description;

    // Metadata - Pega Standard Fields
    private String pxCreateOperator;
    private java.time.LocalDateTime pxCreateDateTime;
    private String pxUpdateOperator;
    private java.time.LocalDateTime pxUpdateDateTime;
}
