# SwishLad – Testing and Quality Assurance

## 1. Introduction

This document describes the testing approach planned for the SwishLad e-commerce mobile application.

The purpose of testing is to identify errors, verify functionality, and ensure that the application meets its specified requirements.

## 2. Testing Objectives

- Verify that application features work as expected.
- Identify and resolve software defects.
- Ensure a consistent user experience.
- Verify communication with backend services.
- Check application stability and reliability.
- Confirm compatibility with supported Android devices.

## 3. Testing Types

### 3.1 Functional Testing

Functional testing will verify individual application features, including:

- User registration and login.
- Product browsing.
- Product search.
- Product details.
- Shopping cart operations.
- Checkout and order placement.
- User profile management.

### 3.2 UI Testing

UI testing will verify:

- Screen layouts.
- Buttons and input fields.
- Navigation between screens.
- Text visibility and readability.
- Consistency of the application interface.

### 3.3 Integration Testing

Integration testing will verify communication between the mobile application and backend services.

It will cover:

- Authentication requests.
- Product data retrieval.
- Cart operations.
- Order submission.
- API response handling.

### 3.4 Error Handling Testing

This testing will verify how the application responds to:

- Invalid input.
- Incorrect login credentials.
- Network interruptions.
- Server errors.
- Missing or unavailable data.

### 3.5 Compatibility Testing

The application will be tested on supported Android devices and operating-system versions to identify compatibility issues.

## 4. Test Cases

The following test cases are planned for the application.

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-01 | Launch application | Home screen opens successfully |
| TC-02 | Register with valid details | Account is created |
| TC-03 | Login with valid credentials | User is authenticated |
| TC-04 | Search for a product | Relevant products appear |
| TC-05 | Open product details | Product information is displayed |
| TC-06 | Add product to cart | Product appears in cart |
| TC-07 | Update cart quantity | Cart quantity and subtotal update |
| TC-08 | Remove cart item | Product is removed |
| TC-09 | Submit an order | Order is processed successfully |
| TC-10 | Disconnect internet | Appropriate error handling is displayed |

## 5. Testing Environment

The planned testing environment includes:

- Android smartphone or emulator.
- React Native development environment.
- Android SDK and build tools.
- Visual Studio Code.
- Available backend services and APIs.

## 6. Defect Management

Any identified defect will be documented and reviewed.

The development team will:

1. Identify the issue.
2. Record the steps required to reproduce it.
3. Determine its possible cause.
4. Implement a correction.
5. Retest the affected functionality.

## 7. Test Results

Actual test results will be recorded after implementing and testing the corresponding application features.

| Test ID | Actual Result | Status |
|---|---|---|
| TC-01 to TC-10 | Pending implementation and testing | Not Tested |

## 8. Conclusion

Testing and quality assurance will be performed throughout the development process to improve application reliability, functionality, and usability.

*Note: The test cases listed above are planned test scenarios. They must be executed before being reported as passed.*