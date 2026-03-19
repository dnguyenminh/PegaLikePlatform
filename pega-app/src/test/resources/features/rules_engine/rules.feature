Feature: Business Rules Granular Scenarios

  Background:
    Given "Admin" is an actor who can call the API

  Scenario: Create and Evaluate Decision Table with Specific Logic
    When "Admin" creates a decision table:
      """
      {
        "name": "EligibilityTable",
        "className": "Work-Loan",
        "evaluationMode": "FIRST_HIT",
        "columnsJson": "[{\"name\":\"income\", \"property\":\".income\", \"operator\":\">\"}]",
        "resultColumnsJson": "[{\"name\":\"status\"}]",
        "rowsJson": "[[10000, \"High\"], [5000, \"Medium\"]]",
        "otherwiseResultJson": "{\"status\":\"Low\"}"
      }
      """
    Then the response status code should be 200
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"income": 12000}
      }
      """
    And "Admin" evaluates "DecisionTable" "EligibilityTable" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "results[0].status" with value "High"
    
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"income": 6000}
      }
      """
    And "Admin" evaluates "DecisionTable" "EligibilityTable" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "results[0].status" with value "Medium"
    
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"income": 2000}
      }
      """
    And "Admin" evaluates "DecisionTable" "EligibilityTable" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "results[0].status" with value "Low"

  Scenario: Evaluate Decision Table on Step Page with Verification
    When "Admin" creates a decision table:
      """
      {
        "name": "StepPageTable",
        "className": "Work-Loan",
        "evaluationMode": "FIRST_HIT",
        "columnsJson": "[{\"name\":\"income\", \"property\":\".income\", \"operator\":\">\"}]",
        "resultColumnsJson": "[{\"name\":\"status\"}]",
        "rowsJson": "[[10000, \"High\"]]",
        "otherwiseResultJson": "{\"status\":\"Low\"}"
      }
      """
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {
          "Customer": {"income": 15000}
        },
        "stepPage": ".Customer"
      }
      """
    And "Admin" evaluates "DecisionTable" "StepPageTable" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "results[0].status" with value "High"

  Scenario: Evaluate Decision Table on Indexed Step Page with Verification
    When "Admin" creates a decision table:
      """
      {
        "name": "IndexedTable",
        "className": "Work-Loan",
        "evaluationMode": "FIRST_HIT",
        "columnsJson": "[{\"name\":\"income\", \"property\":\".income\", \"operator\":\">\"}]",
        "resultColumnsJson": "[{\"name\":\"status\"}]",
        "rowsJson": "[[5000, \"Medium\"]]",
        "otherwiseResultJson": "{\"status\":\"Low\"}"
      }
      """
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {
          "Loans": [{"income": 8000}]
        },
        "stepPage": ".Loans(1)"
      }
      """
    And "Admin" evaluates "DecisionTable" "IndexedTable" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "results[0].status" with value "Medium"

  Scenario: Create and Evaluate Decision Tree with Logic
    When "Admin" creates a decision tree:
      """
      {
        "name": "ApprovalTree",
        "className": "Work-Loan",
        "treeJson": "{\"property\":\".creditScore\", \"branches\":[{\"operator\":\">=\", \"value\":700, \"result\":\"Approved\"}, {\"operator\":\"<\", \"value\":700, \"result\":\"Rejected\"}]}"
      }
      """
    Then the response status code should be 200
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"creditScore": 750}
      }
      """
    And "Admin" evaluates "DecisionTree" "ApprovalTree" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "result" with value "Approved"
    
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"creditScore": 650}
      }
      """
    And "Admin" evaluates "DecisionTree" "ApprovalTree" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "result" with value "Rejected"

  Scenario: Create and Evaluate When Rule with Logic
    When "Admin" creates a when rule:
      """
      {
        "name": "IsEligible",
        "className": "Work-Loan",
        "conditionJson": "{\"logic\":\"AND\", \"conditions\":[{\"property\":\".age\", \"operator\":\">=\", \"value\":\"18\"}]}"
      }
      """
    Then the response status code should be 200
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"age": 25}
      }
      """
    And "Admin" evaluates "WhenRule" "IsEligible" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "result" with value "true"
    
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"age": 16}
      }
      """
    And "Admin" evaluates "WhenRule" "IsEligible" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "result" with value "false"

  Scenario: Rule Resolution for Decision Table
    When "Admin" creates a decision table:
      """
      {
        "name": "ResolutionTable",
        "className": "Work-Loan",
        "evaluationMode": "FIRST_HIT",
        "columnsJson": "[]",
        "resultColumnsJson": "[]",
        "rowsJson": "[]"
      }
      """
    And "Admin" resolves rule "ResolutionTable" of type "DecisionTable" for class "Work-Loan"
    Then the response status code should be 200

  Scenario: Rule Resolution for When Rule
    When "Admin" creates a when rule:
      """
      {
        "name": "ResolutionWhen",
        "className": "Work-Loan",
        "conditionJson": "{\"logic\":\"AND\", \"conditions\":[]}"
      }
      """
    And "Admin" resolves rule "ResolutionWhen" of type "WhenRule" for class "Work-Loan"
    Then the response status code should be 200

  Scenario: Get All Rules List
    When "Admin" gets all rules
    Then the response status code should be 200

  Scenario: Create and Execute Data Transform with Logic
    When "Admin" creates a data transform:
      """
      {
        "name": "InitializeLoan",
        "className": "Work-Loan",
        "actionsJson": "[{\"action\":\"Set\", \"target\":\".status\", \"source\":\".literal_New\"}, {\"action\":\"Set\", \"target\":\".pyLabel\", \"source\":\".literal_LoanInitialization\"}]"
      }
      """
    Then the response status code should be 200
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"literal_New":"New", "literal_LoanInitialization":"Loan Initialization"}
      }
      """
    And "Admin" evaluates "DataTransform" "InitializeLoan" for class "Work-Loan" using prepared context
    Then the response status code should be 200
    And the response body should contain "result.status" with value "New"
    And the response body should contain "result.pyLabel" with value "Loan Initialization"
