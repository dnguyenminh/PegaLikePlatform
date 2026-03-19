Feature: Case Management Granular Scenarios

  Background:
    Given "Admin" is an actor who can call the API

  Scenario: Create a new Case Type
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"name":"LoanRequest", "description":"Case for loan requests"}
      }
      """
    When "Admin" creates a case type using prepared context
    Then the response status code should be 201

  Scenario: List All Case Types
    When "Admin" gets all case types
    Then the response status code should be 200

  Scenario: Create a Case Instance
    When "Admin" creates a case instance for type 1 with operator "lsa_admin"
    Then the response status code should be 201

  Scenario: Get Open Cases List
    When "Admin" gets all open cases
    Then the response status code should be 200

  Scenario: Get Case History
    When "Admin" gets history for case "C-1"
    Then the response status code should be 200

  Scenario: Advance Case Stage
    When "Admin" advances case "C-1" to "Approval" as "lsa_admin"
    Then the response status code should be 200

  Scenario: Escalate Case
    When "Admin" escalates case "C-1" to "Manager" with reason "Urgent" and urgency 20 as "lsa_admin"
    Then the response status code should be 200

  Scenario: Resolve Case
    When "Admin" resolves case "C-1" as "Approved" as "lsa_admin"
    Then the response status code should be 200

  Scenario: Get User Worklist
    When "Admin" gets worklist for "lsa_admin"
    Then the response status code should be 200

  Scenario: Get Case Details by ID
    When "Admin" gets details for case "C-1"
    Then the response status code should be 200

  Scenario: Assign Case to User
    When "Admin" assigns case "C-1" to "dev_user"
    Then the response status code should be 200

  Scenario: Get Workbasket List
    When "Admin" gets all workbaskets
    Then the response status code should be 200

  Scenario: Get Items in Workbasket
    When "Admin" gets items for workbasket "DefaultBasket"
    Then the response status code should be 200

  Scenario: Update Case Data
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"status":"Pending-Info"}
      }
      """
    When "Admin" updates case "C-1" using prepared context
    Then the response status code should be 200

  Scenario: Delete Case Instance
    When "Admin" deletes case "C-1"
    Then the response status code should be 204
