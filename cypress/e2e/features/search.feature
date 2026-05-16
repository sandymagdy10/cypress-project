Feature: Search Functionality

Scenario: TC-08 Valid search term returns matching products
  Given I open the homepage
  And I load the example test data
  When I search for a valid term
  Then matching product cards should exist

Scenario: TC-09 Search with no results shows an empty-state message
  Given I open the homepage
  And I load the example test data
  When I search for an invalid term
  Then matching product cards should not exist
