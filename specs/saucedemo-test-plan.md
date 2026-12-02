# SauceDemo Core E-commerce Test Plan

## Application Overview

Test the public SauceDemo storefront at https://www.saucedemo.com/ across five typical user operations: account access, product discovery, cart management, checkout, and order completion. The login page publicly lists standard_user and the shared password secret_sauce; use these demo credentials only. Each scenario must be independently runnable from a clean browser context with no prior cart or session state. Start each scenario at the login URL unless the steps explicitly establish the starting state. For signed-in flows, log in as standard_user. Do not rely on state left by another test. Verify visible UI, routes, cart counts, validation messages, product data, and order confirmation; fail if expected controls or outcomes are absent or inconsistent.

## Test Scenarios

### 1. Account Access

**Seed:** `tests/example.spec.ts`

#### 1.1. Successful login

**File:** `tests/account-access/successful-login.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/ in a clean browser context.
    - expect: The Swag Labs login form is visible with Username, Password, and Login controls.
  2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    - expect: The browser navigates to /inventory.html.
    - expect: The Products catalog is visible.

#### 1.2. Login requires a username

**File:** `tests/account-access/login-required-username.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/ in a clean browser context and leave both fields blank.
    - expect: The login form is visible.
  2. Click Login.
    - expect: An inline error states that Username is required.
    - expect: The user remains on the login page.

#### 1.3. Login requires a password

**File:** `tests/account-access/login-required-password.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/ in a clean browser context.
    - expect: The login form is visible.
  2. Enter standard_user in Username, leave Password blank, and click Login.
    - expect: An inline error states that Password is required.
    - expect: The user remains on the login page.

#### 1.4. Locked-out account is rejected

**File:** `tests/account-access/locked-out-user.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/ in a clean browser context.
    - expect: The login form is visible.
  2. Enter locked_out_user and secret_sauce, then click Login.
    - expect: An inline error explains that the user has been locked out.
    - expect: The user is not taken to the product catalog.

#### 1.5. Logout returns to login

**File:** `tests/account-access/logout.spec.ts`

**Steps:**
  1. Open the login page and sign in as standard_user using secret_sauce.
    - expect: The Products catalog is visible.
  2. Open the navigation menu and select Logout.
    - expect: The browser returns to the login page.
    - expect: The Username and Password fields are available.
    - expect: Opening the inventory URL without signing in does not expose the authenticated catalog.

### 2. Product Discovery

**Seed:** `tests/example.spec.ts`

#### 2.1. Browse the product catalog

**File:** `tests/product-discovery/catalog-products.spec.ts`

**Steps:**
  1. Open the login page and sign in as standard_user using secret_sauce.
    - expect: The Products page shows six products.
    - expect: Each product displays a name, description, price, and Add to cart control.

#### 2.2. Sort products from lowest to highest price

**File:** `tests/product-discovery/sort-products-by-price.spec.ts`

**Steps:**
  1. Sign in as standard_user and select Price (low to high) from Sort products.
    - expect: The sort control shows Price (low to high) as selected.
    - expect: Product prices are in ascending order, starting with Sauce Labs Onesie at $7.99 and Sauce Labs Bike Light at $9.99.
    - expect: All six products remain visible.

#### 2.3. Open product details and return to catalog

**File:** `tests/product-discovery/product-details.spec.ts`

**Steps:**
  1. Sign in as standard_user and open the Sauce Labs Backpack product details from the catalog.
    - expect: The details page shows Sauce Labs Backpack, its description, and the $29.99 price.
    - expect: An Add to cart control and Back to products control are visible.
  2. Select Back to products.
    - expect: The Products catalog is shown again.

### 3. Shopping Cart

**Seed:** `tests/example.spec.ts`

#### 3.1. Add products and review cart

**File:** `tests/shopping-cart/add-and-review-items.spec.ts`

**Steps:**
  1. Sign in as standard_user and add Sauce Labs Backpack and Sauce Labs Bike Light from the catalog.
    - expect: The cart badge shows 2.
  2. Open the cart.
    - expect: The cart contains exactly the Backpack and Bike Light, each with quantity 1 and the correct product price.
    - expect: Continue Shopping and Checkout controls are visible.

#### 3.2. Remove an item and verify an empty cart

**File:** `tests/shopping-cart/remove-item-and-empty-cart.spec.ts`

**Steps:**
  1. Sign in as standard_user, add Sauce Labs Backpack, and open the cart.
    - expect: The cart shows the Backpack and a cart badge of 1.
  2. Select Remove for the Backpack.
    - expect: The Backpack is no longer listed.
    - expect: The cart badge is empty or absent.
    - expect: The empty cart still offers Continue Shopping and Checkout controls.

### 4. Checkout

**Seed:** `tests/example.spec.ts`

#### 4.1. Checkout requires customer information

**File:** `tests/checkout/checkout-required-fields.spec.ts`

**Steps:**
  1. Sign in as standard_user, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form shows First Name, Last Name, Zip/Postal Code, Cancel, and Continue.
  2. Leave all fields blank and select Continue.
    - expect: An inline validation error indicates that First Name is required.
    - expect: The checkout information page remains open.

#### 4.2. Review customer details and order totals

**File:** `tests/checkout/review-order-summary.spec.ts`

**Steps:**
  1. Sign in as standard_user, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The checkout information form is visible.
  2. Enter Ada, Lovelace, and 10001 in First Name, Last Name, and Zip/Postal Code, then select Continue.
    - expect: The Checkout: Overview page shows Sauce Labs Backpack at $29.99.
    - expect: Payment and shipping information are displayed.
    - expect: The summary shows item total $29.99, tax $2.40, and total $32.39.
    - expect: Finish and Cancel controls are visible.

### 5. Order Completion

**Seed:** `tests/example.spec.ts`

#### 5.1. Complete a demo order

**File:** `tests/order-completion/complete-demo-order.spec.ts`

**Steps:**
  1. In a clean browser context, sign in as standard_user, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The customer information form is shown.
  2. Enter Ada, Lovelace, and 10001, then select Continue.
    - expect: The order overview shows the Backpack and the calculated total.
  3. Select Finish.
    - expect: The Checkout: Complete! page displays Thank you for your order!
    - expect: A delivery confirmation message is visible.
    - expect: The cart is empty.
    - expect: Back Home is available.
  4. Select Back Home.
    - expect: The Products catalog is shown again.
