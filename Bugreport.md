Bug Report – SauceDemo

BUG-001: Application navigates to Checkout screen eventhough Cart section is empty

Module: Shopping Cart

Environment: FTA

Application: SauceDemo

Browser: Chrome

OS: Windows 11

Severity: Major

Priority: High

Status: Open

Preconditions

User should be logged in with valid credentials.

Inventory page should be displayed.

Steps to Reproduce

Open https://www.saucedemo.com/

Login using valid credentials.

Select any product.

Click the Add to Cart button.

remove the added product

Application still navigates to the Checkout section

Expected Result

The application should not navigate to the Checkout section when there is no product available in the cart section.

Actual Result

Application navigates to the Cart section eventhough products in the cart section is empty.

Evidence

Attach screenshot or video demonstrating the issue.

Test Data

Username: standard_user
