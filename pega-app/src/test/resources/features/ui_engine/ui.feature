Feature: UI, SLA, and Reporting Granular Scenarios

  Background:
    Given "Admin" is an actor who can call the API

  # UI Engine (10 Scenarios)
  Scenario: List UI Sections
    When "Admin" gets all UI sections
    Then the response status code should be 200

  Scenario: Create UI Section Definition
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"name":"CustomerHeader", "className":"Data-Customer"}
      }
      """
    When "Admin" creates a UI section using prepared context
    Then the response status code should be 200

  Scenario: Get UI Section by Name
    When "Admin" gets UI section "CustomerHeader"
    Then the response status code should be 200

  Scenario: List Harnesses
    When "Admin" gets harnesses of type "Perform"
    Then the response status code should be 200

  Scenario: Get Render Spec for Harness
    When "Admin" gets render spec for class "Work-Loan" and harness "Perform"
    Then the response status code should be 200

  Scenario: Create UI Portal
    When "Admin" creates UI portal "ManagerPortal"
    Then the response status code should be 200

  Scenario: Get UI Portal Configuration
    When "Admin" gets UI portal "ManagerPortal"
    Then the response status code should be 200

  Scenario: List UI Menus
    When "Admin" gets all UI menus
    Then the response status code should be 200

  Scenario: Get UI Rendering Metadata
    When "Admin" gets UI metadata for "Work-Loan"
    Then the response status code should be 200

  Scenario: Delete UI Section
    When "Admin" deletes UI section "OldHeader"
    Then the response status code should be 204

  # SLA (7 Scenarios)
  Scenario: Create SLA Definition
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"name":"LoanSLA", "goalDays":1, "deadlineDays":3}
      }
      """
    When "Admin" creates an SLA using prepared context
    Then the response status code should be 200

  Scenario: List All SLAs
    When "Admin" lists all SLAs
    Then the response status code should be 200

  Scenario: Calculate SLA Milestones
    When "Admin" calculates milestones for SLA 1 with start time "2026-03-17T10:00:00Z"
    Then the response status code should be 200

  Scenario: Check SLA Status
    When "Admin" checks status for SLA 1 with start "2026-03-17T10:00:00Z" and current "2026-03-18T10:00:00Z"
    Then the response status code should be 200

  Scenario: Update SLA Goal and Deadline
    When "Admin" updates SLA 1 with goal 2 and deadline 5
    Then the response status code should be 200

  Scenario: List Overdue Items by SLA
    When "Admin" lists overdue items for SLA 1
    Then the response status code should be 200

  Scenario: Delete SLA Definition
    When "Admin" deletes SLA 1
    Then the response status code should be 204

  # Reporting (10 Scenarios)
  Scenario: Get Dashboard SLA Metrics
    When "Admin" gets SLA metrics from dashboard
    Then the response status code should be 200

  Scenario: Get Dashboard Statistics
    When "Admin" gets dashboard statistics
    Then the response status code should be 200

  Scenario: Get Recent System Activity
    When "Admin" gets recent activity
    Then the response status code should be 200

  Scenario: List All Reports
    When "Admin" lists all reports
    Then the response status code should be 200

  Scenario: Create Custom Report
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"title":"Open Loans", "className":"Work-Loan"}
      }
      """
    When "Admin" creates a report using prepared context
    Then the response status code should be 200

  Scenario: Run Report by ID
    When "Admin" runs report 1
    Then the response status code should be 200

  Scenario: Export Report to Excel
    When "Admin" exports report 1 to "Excel"
    Then the response status code should be 200

  Scenario: Get Report Definition
    When "Admin" gets definition for report 1
    Then the response status code should be 200

  Scenario: Update Report Filter
    When "Admin" updates report 1 with filter "Status = 'New'"
    Then the response status code should be 200

  Scenario: Delete Report Definition
    When "Admin" deletes report 1
    Then the response status code should be 204
