// ==============================
// PEGALIKE RULE UI SCHEMAS REGISTRY
// ==============================
// Defines the exact semantic UI layout (Tabs, Sections, Fields) for each Rule Type
// mimicking the precision of Pega Dev Studio.

export const SLA_SCHEMA = {
  tabs: [
    {
      id: "general",
      label: "General",
      sections: [
        {
          id: "goal",
          title: "Goal (Mục Tiêu)",
          fields: [
            { name: "goal.days", label: "Days", type: "number", required: true, helpText: "Days to reach the Goal" },
            { name: "goal.hours", label: "Hours", type: "number", required: true },
            { name: "goal.action", label: "Action on Goal", type: "select", options: ["None", "NotifyManager", "EscalateToDirector"] }
          ]
        },
        {
          id: "deadline",
          title: "Deadline (Hạn Chót)",
          fields: [
            { name: "deadline.days", label: "Days", type: "number", required: true },
            { name: "deadline.hours", label: "Hours", type: "number", required: true },
            { name: "deadline.urgencyIncrease", label: "Urgency Increase", type: "number", helpText: "Increase case urgency by (1-100)" },
            { name: "deadline.action", label: "Action on Deadline", type: "select", options: ["None", "NotifyManager", "EscalateToDirector"] }
          ]
        },
        {
          id: "passedDeadline",
          title: "Passed Deadline (Quá Hạn)",
          fields: [
            { name: "passedDeadline.repeats", label: "Enable Repeating Action", type: "boolean" },
            { name: "passedDeadline.hoursInterval", label: "Repeat Interval (Hours)", type: "number" },
            { name: "passedDeadline.urgencyIncrease", label: "Urgency Increase per Event", type: "number" },
            { name: "passedDeadline.action", label: "Action", type: "string" }
          ]
        }
      ]
    },
    {
      id: "history",
      label: "History & Custom Fields",
      sections: [
        {
          id: "audit",
          title: "History",
          fields: [
            { name: "pyDescription", label: "Description", type: "textarea", fullWidth: true }
          ]
        }
      ]
    }
  ]
};

export const ACTIVITY_SCHEMA = {
  tabs: [
    {
      id: "steps",
      label: "Steps",
      sections: [
        {
          id: "activity_logic",
          title: "Activity Execution Logic",
          fields: [
            { name: "logicType", label: "Logic Type", type: "select", options: ["Standard", "Utility", "Connect", "Route"], required: true },
            { name: "sourceCode", label: "Raw Code / Method Execution Payload", type: "code", fullWidth: true, helpText: "Define custom JSON step objects for 'Obj-Save', 'Property-Set' or map Java execution blocks." }
          ]
        }
      ]
    },
    {
      id: "params",
      label: "Parameters",
      sections: [
        {
          id: "parameters",
          title: "Incoming Parameters Definition",
          fields: [
            { name: "parametersMap", label: "Parameters JSON Array", type: "code", fullWidth: true, helpText: "E.g. [{ name: 'CustomerID', type: 'String', required: true }]" }
          ]
        }
      ]
    },
    {
      id: "security",
      label: "Security",
      sections: [
        {
          id: "privileges",
          title: "Execution Privileges",
          fields: [
            { name: "requireAuthentication", label: "Require Authentication", type: "boolean" },
            { name: "privilegeClass", label: "Privilege Class", type: "string" },
            { name: "privilegeName", label: "Privilege Name", type: "string" }
          ]
        }
      ]
    }
  ]
};

export const DATA_TRANSFORM_SCHEMA = {
  tabs: [
    {
      id: "definition",
      label: "Definition",
      sections: [
        {
          id: "actions",
          title: "Set Actions",
          fields: [
            { name: "superClassTransform", label: "Call Superclass Data Transform?", type: "boolean", helpText: "Combine with inherited transform if checked." },
            { name: "actionsRaw", label: "Actions Matrix (JSON)", type: "code", fullWidth: true, helpText: "Action pairs mapping [ { action: 'Set', target: '.CreditScore', source: 'Param.Score' } ]" }
          ]
        }
      ]
    },
    {
      id: "pages_classes",
      label: "Pages & Classes",
      sections: [
        {
          id: "pageDefs",
          title: "Referenced Clipboard Pages",
          fields: [
            { name: "pagesRaw", label: "Pages Configuration (JSON)", type: "code", fullWidth: true }
          ]
        }
      ]
    }
  ]
};

export const CLASS_SCHEMA = {
  tabs: [
    {
      id: "general",
      label: "General",
      sections: [
        {
          id: "inheritance",
          title: "Class Inheritance",
          fields: [
            { name: "classType", label: "Class Type", type: "select", options: ["Abstract", "Concrete", "ClassGroup"], required: true },
            { name: "inheritsFrom", label: "Pattern Inheritance", type: "string", required: true, helpText: "Prefix matching class pattern." },
            { name: "directedInheritance", label: "Directed Inheritance", type: "string", helpText: "Explicit parent class like Work- or Data-" }
          ]
        },
        {
          id: "keys",
          title: "Keys",
          fields: [
            { name: "keys[0]", label: "Primary Key", type: "string", required: true, helpText: "Usually .pyID or .pzInsKey" }
          ]
        }
      ]
    },
    {
      id: "advanced",
      label: "Advanced",
      sections: [
        {
          id: "database",
          title: "Database Mapping",
          fields: [
            { name: "tableName", label: "Explicit Table Name", type: "string" },
            { name: "database", label: "Database Connection", type: "string" }
          ]
        }
      ]
    }
  ]
};

// Expose a central registry loader
export const SCHEMA_REGISTRY = {
  "Rule-Obj-SLADefinition": SLA_SCHEMA,
  "Rule-Obj-Activity": ACTIVITY_SCHEMA,
  "Rule-Declare-DataTransform": DATA_TRANSFORM_SCHEMA,
  "Rule-Obj-Class": CLASS_SCHEMA
};
