Feature: Homepage

Scenario: TC-04 Homepage loads with correct title and product cards
  Given I open the homepage
  Then the page title should include "Practice Software Testing"
  And the product cards should be visible

Scenario: TC-05 Logo / Home nav click navigates back to homepage
  Given I open the login page
  When I click the Home logo
  Then I should be on the homepage
