Feature: Product Detail & Categories

Scenario: TC-10 Product images are displayed on the detail page
  Given I open the homepage
  When I open the first product
  Then I should be on a product detail page
  And the product images should be visible

Scenario: TC-11 Clicking a category shows products from that category
  Given I open the homepage
  When I open the categories menu
  And I navigate to the "nav-hand-tools" category
  Then I should be on the "hand-tools" page
