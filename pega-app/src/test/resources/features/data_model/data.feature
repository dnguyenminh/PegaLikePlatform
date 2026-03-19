Feature: Data Model and Integration Granular Scenarios

  Background:
    Given "Admin" is an actor who can call the API

  Scenario: Create and Verify Data Class and Property with Rigor
    When "Admin" creates a class:
      """
      {
        "name": "Data-Customer",
        "label": "Customer Data",
        "description": "Customer data class",
        "ruleset": "FinancialConsolidation",
        "version": "01-01-01",
        "classType": "CONCRETE"
      }
      """
    Then the response status code should be 200
    And "Admin" creates a property:
      """
      {
        "name": "CustomerID",
        "className": "Data-Customer",
        "type": "String",
        "description": "Unique identifier for customer"
      }
      """
    Then the response status code should be 200
    And the response body should contain "name" with value "CustomerID"
    And the response body should contain "className" with value "Data-Customer"

  Scenario: Create and Load Data Page with Verification
    When "Admin" creates a data page:
      """
      {
        "name": "D_CustomerProfile",
        "objectClass": "Data-Customer",
        "sourceType": "Static",
        "refreshStrategy": "None",
        "description": "Customer profile data page"
      }
      """
    Then the response status code should be 200
    Given "Admin" prepares the following evaluation context:
      """
      {
        "ParameterPage": {"CustomerID": "C-12345"}
      }
      """
    And "Admin" loads data page "D_CustomerProfile" using prepared context
    Then the response status code should be 200
    And the response body should contain "CustomerID" with value "C-12345"
    And the response body should contain "_pxObjClass" with value "Data-Customer"

  Scenario: Create Connector and Execute with Verification
    When "Admin" creates a connector:
      """
      {
        "name": "ExternalService",
        "connectorType": "REST",
        "baseUrl": "https://api.external.com",
        "requestPath": "/v1/data",
        "httpMethod": "GET"
      }
      """
    Then the response status code should be 200
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {"query": "test"}
      }
      """
    And "Admin" executes connector "ExternalService" using prepared context
    Then the response status code should be 200
    And the response body should contain "_url" with value "https://api.external.com/v1/data"

  Scenario: Update and Verify Clipboard Page with Complex Data
    Given "Admin" prepares the following evaluation context:
      """
      {
        "PrimaryPage": {
          "Status": "Pending-Verification",
          "Amount": 25000,
          "Customer": {
            "FirstName": "John",
            "LastName": "Doe"
          }
        }
      }
      """
    When "Admin" updates clipboard page "pyWorkPage" for session "rigor-session" with prepared context
    Then the response status code should be 200
    When "Admin" gets clipboard page "pyWorkPage" for session "rigor-session"
    Then the response status code should be 200
    And the response body should contain "Status" with value "Pending-Verification"
    And the response body should contain "Amount" with value "25000"
    And the response body should contain "Customer.FirstName" with value "John"
    And the response body should contain "Customer.LastName" with value "Doe"

  Scenario: Clear Data Page Cache and Verify
    When "Admin" creates a data page:
      """
      {
        "name": "D_TempCache",
        "className": "Data-Temp"
      }
      """
    And "Admin" clears cache for data page "D_TempCache"
    Then the response status code should be 200

  Scenario: Create Data Source and Test Connectivity
    When "Admin" creates data source "FinDB" of type "Postgres"
    Then the response status code should be 200
    And "Admin" tests connectivity for connector 1
    Then the response status code should be 200
