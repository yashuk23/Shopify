# Shopify - E-Commerce Application

## Overview

Shopify is a full-stack E-Commerce web application built using Spring Boot, React, and MySQL. The application provides a seamless shopping experience with product browsing, category filtering, cart management, inventory tracking, and responsive user interfaces.

## Features

* Product Management (Add, Update, Delete Products)
* Category-Based Product Filtering
* Shopping Cart Functionality
* Inventory Management
* Product Image Uploads
* Responsive User Interface
* RESTful API Integration
* Search and Filter Products
* Secure Backend Architecture

## Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Axios

### Backend

* Spring Boot
* Spring Data JPA
* Hibernate
* Maven

### Database

* MySQL

## Project Structure

```
Shopify/
├── Backend/
│   ├── src/
│   ├── pom.xml
│   └── ...
├── Frontend/
│   ├── src/
│   ├── public/
│   └── ...
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/Shopify.git
cd Shopify
```

### Backend Setup

```bash
cd Backend
mvn clean install
mvn spring-boot:run
```

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

## Database Configuration

Update the `application.properties` file:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/shopify
spring.datasource.username=root
spring.datasource.password=your_password
```

## API Endpoints

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /products      | Get all products  |
| GET    | /products/{id} | Get product by ID |
| POST   | /products      | Add product       |
| PUT    | /products/{id} | Update product    |
| DELETE | /products/{id} | Delete product    |


## Future Enhancements

* User Authentication & Authorization
* Payment Gateway Integration
* Wishlist Functionality
* Order Tracking
* Admin Dashboard
* Product Reviews & Ratings

## Author

**Yash Kanawade**

