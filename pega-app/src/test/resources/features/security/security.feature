Feature: Security and Identity Granular Scenarios

  Background:
    Given "Admin" is an actor who can call the API

  Scenario: Create and Verify Access Group
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {
          "name": "LSA_AccessGroup",
          "applicationName": "FinancialApp",
          "roles": ["LSA", "SysAdmin"]
        }
      }
      """
    When "Admin" creates an access group using prepared context
    Then the response status code should be 200
    And the response body should contain "name" with value "LSA_AccessGroup"
    And the response body should contain "roles[0]" with value "LSA"
    And the response body should contain "roles[1]" with value "SysAdmin"

  Scenario: Create and Verify Operator Profile
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {
          "operatorId": "LSA_User",
          "fullName": "LSA Architect",
          "email": "lsa@example.com",
          "defaultAccessGroup": "LSA_AccessGroup"
        }
      }
      """
    When "Admin" creates an operator profile using prepared context
    Then the response status code should be 200
    And the response body should contain "operatorId" with value "LSA_User"
    And the response body should contain "fullName" with value "LSA Architect"

  Scenario: Authenticate Operator with Success
    When "Admin" creates an operator profile:
      """
      {
        "operatorId": "AuthUser",
        "passwordHash": "pass123"
      }
      """
    And "Admin" logs in as "AuthUser" with password "pass123"
    Then the response status code should be 200
    And the response body should contain "authenticated" with value "true"

  Scenario: Check Access for Operator
    When "Admin" creates an access group:
      """
      {
        "name": "ManagerAccess",
        "roles": ["SysAdmin"]
      }
      """
    And "Admin" creates an operator profile:
      """
      {
        "operatorId": "ManagerUser",
        "defaultAccessGroup": "ManagerAccess"
      }
      """
    And "Admin" checks access for "ManagerUser" on "Report" for action "View"
    Then the response status code should be 200
    And the response body should contain "granted" with value "true"

  Scenario: Check Ruleset Stack for Operator
    When "Admin" creates an access group:
      """
      {
        "name": "StackGroup",
        "rulesetStack": [{"name": "FinancialConsolidation", "version": "01-01-01"}]
      }
      """
    And "Admin" creates an operator profile:
      """
      {
        "operatorId": "StackUser",
        "defaultAccessGroup": "StackGroup"
      }
      """
    And "Admin" gets ruleset stack for "StackUser"
    Then the response status code should be 200
    And the response body should contain "[0].name" with value "FinancialConsolidation"

  Scenario: Disable Operator and Verify Status
    When "Admin" creates an operator profile:
      """
      {
        "operatorId": "DisableMe",
        "fullName": "Disable Me",
        "email": "disable@example.com"
      }
      """
    And "Admin" disables operator "DisableMe"
    Then the response status code should be 200
    And the response body should contain "disabled" with value "true"
