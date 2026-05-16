Feature: Login Tests

Scenario: TC-01 Valid credentials log the user in successfully
  Given I open the login page
  And I load the example test data
  When I login with valid credentials
  Then I should see the sign out button

Scenario: TC-02 Invalid credentials show an error message
  Given I open the login page
  And I load the example test data
  When I login with invalid credentials
  Then I should see a login error message

Scenario: TC-03 Submitting an empty form shows validation errors
  Given I open the login page
  When I submit an empty login form
  And I click the register link
  Then the email input should show a validation error
