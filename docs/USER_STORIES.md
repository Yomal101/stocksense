
# StockSense – User Stories

## Epic 1: Authentication

### US-001: User Registration

As a new user,
I want to create an account,
so that I can access StockSense.

Acceptance Criteria:

- User can enter their name.
- User can enter an email address.
- User can enter a password.
- Email must be unique.
- Password must meet security requirements.
- Password must be securely hashed.
- Successful registration creates a user account.

### US-002: User Login

As a registered user,
I want to log in,
so that I can access my business information.

Acceptance Criteria:

- User can enter email and password.
- Valid credentials allow login.
- Invalid credentials return an error.
- Successful login returns an access token.

## Epic 2: Business Management

### US-003: Create a Business

As a registered user,
I want to create a business,
so that I can manage my shop through StockSense.

Acceptance Criteria:

- User can enter a business name.
- User can enter a business address.
- A business record is created.
- The creator becomes the business owner.

### US-004: Business Data Protection

As a business owner,
I want my business information to remain private,
so that other businesses cannot access my records.

Acceptance Criteria:

- Only authorised members can access business data.
- Users cannot access another business's products.
- Backend APIs verify business membership.

## Epic 3: Product Management

### US-005: Add a Product

As a shop owner,
I want to add products,
so that I can manage my inventory.

Acceptance Criteria:

- User can enter product name.
- User can enter SKU.
- User can select a category.
- User can enter purchase price.
- User can enter selling price.
- User can enter current stock.
- User can enter a minimum stock level.
- Product is saved to the database.
- Duplicate SKU within the same business is rejected.

### US-006: View Products

As a shop owner,
I want to view my product list,
so that I can monitor available inventory.

Acceptance Criteria:

- Products are displayed in a list.
- Product name and SKU are visible.
- Current stock is displayed.
- Product can be searched.

### US-007: Update a Product

As a shop owner,
I want to update product details,
so that my inventory information remains accurate.

Acceptance Criteria:

- User can update permitted product fields.
- Changes are saved.
- Invalid values are rejected.

### US-008: Deactivate a Product

As a shop owner,
I want to deactivate products,
so that discontinued products are no longer available
for normal sales.

Acceptance Criteria:

- Product can be deactivated.
- Historical sales remain available.
- Deactivated products cannot be added to new sales.

## Epic 4: Sales

### US-009: Record a Sale

As a shop staff member,
I want to record a customer sale,
so that the system updates inventory automatically.

Acceptance Criteria:

- User can select products.
- User can enter quantities.
- The system calculates totals.
- Insufficient stock prevents the sale.
- A successful sale decreases stock.
- Stock movements are recorded.

### US-010: View Sales History

As a shop owner,
I want to view previous sales,
so that I can understand business performance.

Acceptance Criteria:

- Sales are displayed chronologically.
- Sale totals are visible.
- Sale details can be viewed.

## Epic 5: Inventory

### US-011: Low-Stock Alerts

As a shop owner,
I want to identify low-stock products,
so that I can replenish them before they run out.

Acceptance Criteria:

- Current stock is compared with minimum stock.
- Low-stock products are identified.
- Relevant alerts are displayed.

### US-012: View Stock History

As a shop owner,
I want to view stock movements,
so that I can understand why inventory quantities changed.

Acceptance Criteria:

- Stock increases are recorded.
- Stock decreases are recorded.
- Movement reasons are available.

## Epic 6: Suppliers and Purchases

### US-013: Manage Suppliers

As a shop owner,
I want to manage suppliers,
so that I can maintain supplier information.

Acceptance Criteria:

- Supplier details can be created.
- Supplier details can be viewed.
- Supplier details can be updated.

### US-014: Receive a Purchase Order

As a shop owner,
I want to mark a purchase order as received,
so that stock quantities increase correctly.

Acceptance Criteria:

- User can create an order.
- User can add products and quantities.
- User can mark the order as received.
- Stock increases only once when received.

## Epic 7: Analytics and Forecasting

### US-015: View Sales Analytics

As a shop owner,
I want to view sales analytics,
so that I can understand sales performance.

Acceptance Criteria:

- Daily sales are displayed.
- Monthly sales are displayed.
- Best-selling products are identified.

### US-016: Generate Demand Forecast

As a shop owner,
I want to forecast product demand,
so that I can plan purchases.

Acceptance Criteria:

- Historical sales data is analysed.
- Seven-day demand is predicted.
- Forecast results are displayed.
- The selected forecasting model is identified.

### US-017: View Reorder Recommendations

As a shop owner,
I want to receive purchase recommendations,
so that I can avoid product shortages.

Acceptance Criteria:

- Current stock is considered.
- Predicted demand is considered.
- Supplier lead time is considered.
- Recommended quantities are calculated.
- The reason for the recommendation is displayed.
