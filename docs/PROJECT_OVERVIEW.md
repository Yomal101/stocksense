
# StockSense – Project Overview

## 1. Project Information

**Project Name:** StockSense

**Project Type:** Full-Stack Web Application with Machine Learning

**Project Category:** Inventory Management and Demand Forecasting

**Target Market:** Small Retail Businesses in Sri Lanka

**Development Type:** Individual Portfolio Project

**Initial Development Period:** 4 Weeks

## 2. Project Description

StockSense is an AI-assisted inventory management and
demand forecasting platform designed for small retail
businesses in Sri Lanka.

The system helps shop owners manage products, suppliers,
sales, purchases and stock levels.

It also analyses historical sales data using machine
learning techniques to predict future product demand
and generate stock-replenishment recommendations.

The main objective is to help retailers make better
purchasing decisions, reduce stock shortages and avoid
unnecessary overstocking.

## 3. Problem Statement

Many small retail businesses manage their inventory
manually or use basic spreadsheets.

This creates several problems:

- Difficulty tracking current stock levels.
- Unexpected product shortages.
- Excessive purchasing and overstocking.
- Limited understanding of sales patterns.
- Difficulty identifying best-selling products.
- Purchasing decisions based on guesswork.

StockSense aims to address these problems through
centralised inventory management, sales analytics
and machine-learning-based demand forecasting.

## 4. Project Objectives

1. Develop a centralised inventory management system.
2. Implement secure user authentication.
3. Manage products, categories and suppliers.
4. Record sales and automatically update stock.
5. Track stock movements.
6. Analyse historical sales data.
7. Predict product demand for the next seven days.
8. Generate stock-replenishment recommendations.
9. Provide a clear business analytics dashboard.

## 5. Target Users

### Primary User: Shop Owner

- Manages the business.
- Manages products and suppliers.
- Records sales and purchases.
- Views analytics.
- Reviews demand forecasts.
- Manages staff access.

### Secondary User: Shop Staff

- Views authorised products.
- Records customer sales.
- Views relevant inventory information.

## 6. Main Features

### Authentication
- User registration.
- User login.
- JWT authentication.
- Role-based access control.

### Product Management
- Create products.
- View products.
- Update products.
- Deactivate products.
- Manage categories.

### Inventory Management
- Track stock quantities.
- Record stock adjustments.
- Maintain stock movement history.
- Identify low-stock products.

### Sales Management
- Record sales.
- Manage sale items.
- Calculate sale totals.
- Automatically reduce inventory.

### Supplier Management
- Create suppliers.
- View suppliers.
- Update supplier information.

### Purchase Management
- Create purchase orders.
- Track purchase order status.
- Receive purchased stock.

### Analytics
- Daily sales.
- Monthly sales.
- Best-selling products.
- Inventory value.
- Low-stock alerts.

### AI Demand Forecasting
- Analyse historical product sales.
- Generate seven-day demand forecasts.
- Compare forecasting models.
- Calculate forecast evaluation metrics.
- Generate reorder recommendations.

## 7. Technology Stack

Frontend:
- React.js
- JavaScript
- Tailwind CSS
- Recharts

Backend:
- Node.js
- Express.js
- REST API

Database:
- PostgreSQL
- Prisma ORM

Machine Learning:
- Python
- FastAPI
- Pandas
- NumPy
- Scikit-learn

Development Tools:
- Visual Studio Code
- Git
- GitHub
- Postman

## 8. System Architecture

The application uses a modular backend architecture
with a separate Python forecasting service.

React communicates with the Node.js Express API.

The Express API manages authentication, business logic
and database operations.

PostgreSQL stores the application's business data.

The Python FastAPI service analyses sales history and
generates demand forecasts.

The Node.js backend communicates with the Python
service when forecasting is required.

## 9. Project Scope

### Included in the First Release

- User authentication.
- Basic business membership and roles.
- Product and category management.
- Supplier management.
- Sales recording.
- Inventory tracking.
- Purchase order management.
- Analytics dashboard.
- Seven-day demand forecasting.
- Reorder recommendations.
- Basic automated testing.
- Deployment and documentation.

### Excluded from the First Release

- Payment gateway integration.
- Barcode scanning.
- Mobile applications.
- Multi-branch management.
- Advanced accounting.
- External supplier integrations.
- LLM chatbot.
- Automatic purchasing.

## 10. Expected Outcome

A functional and documented full-stack web application
that demonstrates practical software engineering,
database design, API development, security,
machine learning integration and testing.
