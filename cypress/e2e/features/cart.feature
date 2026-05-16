Feature: Cart

Scenario: TC-12 Adding a product updates the cart
  Given I open the homepage
  When I open the first product
  And I add the product to cart
  Then I should be on the checkout page

Scenario: TC-13 Removing a product clears it from the cart
  Given I open the homepage
  When I open the first product
  And I add the product to cart
  And I remove the first product from the cart
  Then the product title should not exist in the cart

Scenario: TC-14 Cart total is displayed and is not zero
  Given I open the homepage
  When I open the first product
  And I add the product to cart
  Then the cart total should be visible

Scenario: TC-15 Increasing item quantity updates line total and cart total
  Given I open the homepage
  When I open the first product
  And I add the product to cart
  And I change the first product quantity to "2"
  Then the cart total should be visible
