Feature: Contact Form

Scenario: TC-06 Valid contact form submission
  Given I open the contact page
  And I load the example test data
  When I fill the contact form with valid data
  And I select subject "Payments"
  And I submit the contact form
  Then I should see success message

Scenario: TC-07 Empty contact form submission shows validation errors
  Given I open the contact page
  When I submit the contact form
  Then I should see a first name validation error
