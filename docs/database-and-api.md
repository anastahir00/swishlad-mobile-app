# SwishLad – Database and API Documentation

## 1. Introduction

This document describes the planned database and API integration for the SwishLad e-commerce mobile application.

The mobile application is expected to communicate with the existing SwishLad website backend to retrieve and manage shopping-related information.

## 2. Backend Overview

The existing SwishLad website is the intended backend source for the mobile application.

The mobile application will communicate with the backend through REST APIs, subject to the availability of API access and technical documentation.

If the website uses WooCommerce, its REST API may be considered for product and order integration.

## 3. API Communication

The application is expected to use HTTP requests to communicate with backend services.

Common HTTP methods include:

| Method | Purpose |
|---|---|
| GET | Retrieve information |
| POST | Submit information or create resources |
| PUT | Update existing information |
| PATCH | Partially update information |
| DELETE | Remove resources |

API responses may use JSON format for exchanging information between the mobile application and backend.

## 4. Planned API Integration Modules

### 4.1 Authentication API

Expected operations:

- User registration.
- User login.
- User authentication.
- User logout or session termination, depending on backend support.

### 4.2 Product API

Expected operations:

- Retrieve available products.
- Retrieve individual product details.
- Retrieve product categories.
- Search available products.
- Retrieve product images and prices.

### 4.3 Shopping Cart API

Expected operations:

- Add products to cart.
- Retrieve cart contents.
- Update product quantities.
- Remove products from cart.

### 4.4 Order API

Expected operations:

- Submit customer orders.
- Retrieve order details.
- Retrieve order history.
- Check order status.

### 4.5 Customer API

Expected operations:

- Retrieve customer information.
- Update customer profile.
- Manage delivery addresses where supported.

## 5. Data Models

The following are conceptual data entities expected in an e-commerce system. They are not confirmed database tables.

### User

| Attribute | Description |
|---|---|
| User ID | Unique user identifier |
| Name | Customer name |
| Email | Customer email |
| Phone | Contact number |
| Address | Delivery address |

### Product

| Attribute | Description |
|---|---|
| Product ID | Unique product identifier |
| Name | Product name |
| Description | Product description |
| Price | Product price |
| Image | Product image |
| Category ID | Associated category |

### Cart Item

| Attribute | Description |
|---|---|
| Product ID | Selected product |
| Quantity | Selected quantity |
| Unit Price | Price per item |
| Subtotal | Quantity multiplied by unit price |

### Order

| Attribute | Description |
|---|---|
| Order ID | Unique order identifier |
| User ID | Associated customer |
| Order Items | Products included in the order |
| Total Amount | Total order value |
| Order Status | Current order status |
| Order Date | Date of order placement |

## 6. API Security

The following security practices will be considered:

- Use HTTPS for API communication.
- Protect authentication credentials.
- Avoid storing sensitive information in plain text.
- Securely manage authentication tokens.
- Never expose private API keys in the public repository.
- Validate API responses and handle errors appropriately.

## 7. Error Handling

The application should handle common API-related errors, including:

- Network connectivity failures.
- Invalid user credentials.
- Missing or unavailable products.
- Invalid request data.
- Server errors.
- Expired authentication sessions.

Appropriate error messages should be displayed to users.

## 8. Backend Integration Dependencies

Complete API integration depends on:

- Backend access.
- API documentation.
- Authentication method.
- API base URL.
- Required permissions and credentials.
- Available product, customer, cart, and order endpoints.

## 9. Future Updates

This document will be updated when the actual backend architecture, database structure, API endpoints, request parameters, response formats, and authentication process are confirmed.

## 10. Conclusion

The proposed API integration will allow SwishLad to connect its Android application with the existing e-commerce platform and support online shopping functionality.

*Note: All API operations and data entities described here are proposed. They should not be treated as verified backend implementations.*