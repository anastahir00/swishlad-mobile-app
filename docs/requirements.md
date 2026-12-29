# SwishLad – Software Requirements Specification (SRS)

## 1. Introduction

### 1.1 Purpose

This document defines the functional and non-functional requirements of the SwishLad e-commerce mobile application. It serves as a reference for application development, testing, and evaluation.

### 1.2 Project Scope

SwishLad is an Android-based e-commerce application designed to provide customers with a convenient platform for browsing products and placing online orders.

The application is intended to provide product discovery, user authentication, shopping cart management, checkout, and order-related functionality.

### 1.3 Intended Audience

This document is intended for:

- Project developers.
- Project supervisor and evaluators.
- Project team members.
- Future maintainers of the application.

## 2. Functional Requirements

Functional requirements describe the operations and services the application is expected to provide.

### FR-01: User Registration

The system shall allow new users to create accounts by providing the required registration information.

### FR-02: User Login

The system shall allow registered users to log in using their credentials.

### FR-03: User Logout

The system shall allow authenticated users to log out of their accounts.

### FR-04: Home Screen

The system shall display the main shopping interface, including available product categories and featured products where supported.

### FR-05: Product Catalogue

The system shall display available products with relevant information such as product names, images, and prices.

### FR-06: Product Search

The system shall allow users to search for products using keywords.

### FR-07: Product Filtering

The system shall allow users to filter or sort products using available criteria.

### FR-08: Product Details

The system shall display detailed information about a selected product.

### FR-09: Add to Cart

The system shall allow users to add selected products to their shopping cart.

### FR-10: Cart Management

The system shall allow users to update product quantities and remove products from the cart.

### FR-11: Cart Summary

The system shall display the cart subtotal and applicable order charges where supported.

### FR-12: Checkout

The system shall allow users to provide the required information to proceed with an order.

### FR-13: Order Placement

The system shall submit orders through the available backend services.

### FR-14: User Profile

The system shall allow users to view their account information.

### FR-15: Order History

The system shall allow users to view their previous orders where supported by the backend.

## 3. Non-Functional Requirements

Non-functional requirements define the quality, performance, security, and usability expectations of the application.

### NFR-01: Usability

The application should provide a simple, intuitive, and user-friendly interface.

### NFR-02: Performance

The application should respond efficiently to user interactions and minimize unnecessary loading delays.

### NFR-03: Reliability

The application should handle errors appropriately and avoid unexpected crashes during normal usage.

### NFR-04: Security

The application should protect user information and use secure communication when interacting with backend services.

### NFR-05: Maintainability

The source code should be organized into reusable and understandable modules to simplify future updates.

### NFR-06: Compatibility

The application should support compatible Android devices and operating-system versions.

### NFR-07: Scalability

The application architecture should allow additional features and functionality to be introduced in the future.

### NFR-08: Data Integrity

The application should handle product, cart, and order information consistently and avoid unintended data loss.

## 4. Hardware Requirements

Development and testing require:

- A computer capable of running React Native development tools.
- An Android smartphone or Android emulator.
- USB cable for physical-device debugging, where applicable.

## 5. Software Requirements

- Windows, macOS, or Linux development environment.
- Node.js and npm.
- React Native CLI.
- Android Studio.
- Android SDK.
- Visual Studio Code.
- Git and GitHub.

## 6. Assumptions and Dependencies

- Access to the existing SwishLad backend or its APIs will be required for complete online shopping functionality.
- Product, account, and order information will depend on backend availability.
- Some functionality may require third-party services.
- Payment methods will depend on the available backend and payment provider.

## 7. Conclusion

This SRS defines the expected functionality and quality requirements of the SwishLad mobile application. It will serve as a development and testing reference throughout the project lifecycle.

*Note: These are project requirements, not a declaration that every listed feature has already been implemented.*