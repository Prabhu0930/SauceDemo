Feature: SauceDemo shopping and checkout functionality
    As a customer
    I want to browse products, manage my shopping cart, and complete checkout
    So that I can purchase products successfully

    Background:
        Given the user launches the SauceDemo application
        And the user logs in with valid credentials

    @positive @checkout
    Scenario: Successfully purchase two products and log out
        When the user adds two different products to the cart
        And the user opens the shopping cart
        Then the two selected products should be displayed in the cart
        When the user proceeds to checkout
        Then the checkout information page should be displayed
        When the user enters valid first name, last name, and postal code
        And the user continues to the checkout overview
        Then only the selected products should be displayed in the overview
        And the item subtotal and order total should be correct
        When the user finishes the order
        Then the confirmation message "Thank you for your order!" should be displayed
        When the user logs out
        Then the user should be logged out successfully

    @positive @cart
    Scenario: Verify Add to Cart is available after removing a product from the cart
        When the user adds two different products to the cart
        And the user opens the shopping cart
        Then the two selected products should be displayed in the cart
        When the user removes one product from the cart
        And the user navigates back to the products page
        Then the removed product should display the "Add to cart" option

    @negative @empty-cart
    Scenario: Verify checkout behavior when the cart is empty
        When the user adds products to the cart
        And the user opens the shopping cart
        And the user removes all products from the cart
        Then the shopping cart should contain no products
        When the user attempts to proceed to checkout with an empty cart
        Then the application should prevent checkout from proceeding
        When the user navigates back to the products page
        And the user adds one or more products to the cart
        And the user completes the checkout process with valid information
        Then the order should be completed successfully

    @edge @cart-persistence
    Scenario: Verify cart contents after logging out and logging back in
        When the user adds two different products to the cart
        And the user opens the shopping cart
        Then the selected products should be displayed in the cart
        When the user logs out
        And the user logs in again with the same credentials
        And the user opens the shopping cart
        Then the previously added products should still be displayed in the cart
