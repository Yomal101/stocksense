# StockSense: Database Design

## 1. Overview

- Database: PostgreSQL. Accessed through Prisma 6 (schema in backend/prisma/schema.prisma).
- Multi-tenant: every table that belongs to a shop has a business_id, and every query filters by it, so one shop never sees another shop's data.
- Week 1 tables: users, businesses, business_members, categories, suppliers, products.
- Later tables: sales, sale_items, purchase_orders, purchase_order_items, stock_movements (Week 2), forecasts (Week 3).

## 2. Conventions

- Table and column names use snake_case, and table names are plural. In Prisma code the same fields are camelCase (mapped with @map).
- Primary keys are integer ids that count up automatically.
- Money uses NUMERIC(12,2), never floating point.
- Main tables have created_at. Products also have updated_at.
- Products are deactivated (is_active = false), never deleted.

## 3. Tables

### users
People who can log in.

| Column | Type | Rules | Notes |
|---|---|---|---|
| id | int | PK, auto | |
| name | varchar | required | |
| email | varchar | required, unique | Stored in lowercase |
| password_hash | varchar | required | bcrypt hash, never the password |
| created_at | timestamp | default now | |

### businesses
Shops. One shop per account in the first release.

| Column | Type | Rules | Notes |
|---|---|---|---|
| id | int | PK, auto | |
| name | varchar | required | |
| address | varchar | optional | |
| created_at | timestamp | default now | |

### business_members
Links users to shops and stores each person's role.

| Column | Type | Rules | Notes |
|---|---|---|---|
| user_id | int | FK to users | Part of the primary key |
| business_id | int | FK to businesses | Part of the primary key |
| role | enum | OWNER or STAFF, required | OWNER can create, edit and delete |

### categories
Product groups, such as Groceries.

| Column | Type | Rules | Notes |
|---|---|---|---|
| id | int | PK, auto | |
| business_id | int | FK to businesses | |
| name | varchar | required | Unique together with business_id |

### suppliers
Who the shop buys from.

| Column | Type | Rules | Notes |
|---|---|---|---|
| id | int | PK, auto | |
| business_id | int | FK to businesses | |
| name | varchar | required | |
| phone | varchar | optional | |
| lead_time_days | int | default 3 | Days a delivery takes; used for reorder advice in Week 4 |

### products
Items the shop sells.

| Column | Type | Rules | Notes |
|---|---|---|---|
| id | int | PK, auto | |
| business_id | int | FK to businesses | |
| category_id | int | FK to categories, optional | |
| supplier_id | int | FK to suppliers, optional | |
| sku | varchar | required | Unique together with business_id |
| name | varchar | required | |
| description | varchar | optional | |
| purchase_price | numeric(12,2) | required | Cost per unit |
| selling_price | numeric(12,2) | required | |
| stock_quantity | int | default 0 | Current balance |
| min_stock_level | int | default 0 | Low-stock warning threshold |
| is_active | boolean | default true | false = deactivated |
| created_at | timestamp | default now | |
| updated_at | timestamp | auto | |

## 4. Relationships

- users and businesses: many-to-many through business_members. A user can belong to several shops, and a shop can have several users.
- businesses to categories, suppliers and products: one-to-many.
- categories to products: one-to-many (a product may have no category).
- suppliers to products: one-to-many (a product may have no supplier).

## 5. Constraints and rules

| Rule | Where it is enforced |
|---|---|
| Email is unique | Database (unique) |
| SKU is unique within a shop | Database (unique on business_id + sku) |
| Category name is unique within a shop | Database (unique on business_id + name) |
| Role is OWNER or STAFF | Database (enum) |
| A user has one membership row per shop | Database (composite primary key) |
| Prices and stock cannot be negative | API validation (zod) |
| A product's category and supplier belong to the same shop | API check |
| Only OWNER can create, edit or deactivate | API role check |

## 6. Design decisions

1. **Money is NUMERIC, not float.** Floating-point numbers give results like 0.1 + 0.2 = 0.30000000000000004. NUMERIC stores exact values.
2. **SKU is unique per shop, not globally.** Two shops can use the same product code.
3. **Soft delete for products.** Deactivating keeps old sales and stock history meaningful.
4. **business_id on every shop table.** Every query filters by it, and the id comes from the logged-in user's membership, never from the request.
5. **business_members instead of a business_id column on users.** It supports several shops per user later without changing the schema.
6. **stock_quantity is a convenient current balance.** In Week 2, stock_movements will record every change so the balance can be checked and explained.
7. **Lead time lives on the supplier.** The reorder recommendation needs it.
8. **Passwords are stored only as bcrypt hashes.**

## 7. Planned tables (Weeks 2 and 3)

| Table | Purpose | Key columns |
|---|---|---|
| sales | Sale records | id, business_id, total_amount, sale_date, status |
| sale_items | Products in a sale | sale_id, product_id, quantity, unit_price |
| purchase_orders | Orders to suppliers | id, supplier_id, status, order_date |
| purchase_order_items | Products in an order | purchase_order_id, product_id, quantity, unit_cost |
| stock_movements | Stock change history | product_id, movement_type, quantity, reference_id |
| forecasts | Stored demand predictions | product_id, forecast_date, predicted_quantity, model_version |

## 8. ER diagram

See docs/database-er-diagram.png.

## 9. Revision log

| Date | Change |
|---|---|
| 28/11/2026 | Initial design for Week 1 |