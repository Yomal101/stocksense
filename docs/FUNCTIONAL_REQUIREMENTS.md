
# StockSense – Functional Requirements

## 1. Authentication and User Management

| ID | Requirement | Priority |
|---|---|---|
| FR-AUTH-001 | The system shall allow users to register. | Must |
| FR-AUTH-002 | The system shall allow users to log in. | Must |
| FR-AUTH-003 | The system shall securely hash passwords. | Must |
| FR-AUTH-004 | The system shall generate JWT access tokens. | Must |
| FR-AUTH-005 | The system shall allow users to view their profiles. | Should |
| FR-AUTH-006 | The system shall support owner and staff roles. | Must |

## 2. Business Management

| ID | Requirement | Priority |
|---|---|---|
| FR-BIZ-001 | A user shall be able to create a business. | Must |
| FR-BIZ-002 | A business shall have a unique identifier. | Must |
| FR-BIZ-003 | A business owner shall be able to manage members. | Should |
| FR-BIZ-004 | Users shall only access businesses they belong to. | Must |

## 3. Product Management

| ID | Requirement | Priority |
|---|---|---|
| FR-PROD-001 | Users shall be able to add products. | Must |
| FR-PROD-002 | Users shall be able to view products. | Must |
| FR-PROD-003 | Users shall be able to update products. | Must |
| FR-PROD-004 | Users shall be able to deactivate products. | Must |
| FR-PROD-005 | Each product shall have a unique SKU within its business. | Must |
| FR-PROD-006 | Products shall belong to a category. | Should |
| FR-PROD-007 | Users shall be able to search products. | Should |
| FR-PROD-008 | The system shall store current stock quantities. | Must |

## 4. Category Management

| ID | Requirement | Priority |
|---|---|---|
| FR-CAT-001 | Users shall be able to create categories. | Must |
| FR-CAT-002 | Users shall be able to view categories. | Must |
| FR-CAT-003 | Users shall be able to update categories. | Should |
| FR-CAT-004 | Categories shall belong to a business. | Must |

## 5. Supplier Management

| ID | Requirement | Priority |
|---|---|---|
| FR-SUP-001 | Users shall be able to create suppliers. | Must |
| FR-SUP-002 | Users shall be able to view suppliers. | Must |
| FR-SUP-003 | Users shall be able to update suppliers. | Should |
| FR-SUP-004 | Products may be associated with suppliers. | Should |

## 6. Sales Management

| ID | Requirement | Priority |
|---|---|---|
| FR-SALE-001 | Users shall be able to record sales. | Must |
| FR-SALE-002 | A sale shall support multiple products. | Must |
| FR-SALE-003 | The system shall calculate sale totals. | Must |
| FR-SALE-004 | The system shall reduce stock after a successful sale. | Must |
| FR-SALE-005 | The system shall prevent sales exceeding available stock. | Must |
| FR-SALE-006 | Users shall be able to view previous sales. | Must |
| FR-SALE-007 | Cancelled sales shall reverse their stock movements. | Must |

## 7. Inventory Management

| ID | Requirement | Priority |
|---|---|---|
| FR-INV-001 | The system shall maintain current stock quantities. | Must |
| FR-INV-002 | Users shall be able to adjust stock quantities. | Must |
| FR-INV-003 | The system shall record stock movements. | Must |
| FR-INV-004 | The system shall identify low-stock products. | Must |
| FR-INV-005 | Stock changes shall be transaction-safe. | Must |

## 8. Purchase Management

| ID | Requirement | Priority |
|---|---|---|
| FR-PUR-001 | Users shall be able to create purchase orders. | Must |
| FR-PUR-002 | Purchase orders shall contain multiple products. | Must |
| FR-PUR-003 | Users shall be able to update order status. | Must |
| FR-PUR-004 | Received purchases shall increase stock. | Must |
| FR-PUR-005 | Cancelled orders shall not increase stock. | Must |

## 9. Analytics

| ID | Requirement | Priority |
|---|---|---|
| FR-AN-001 | The system shall display daily sales. | Must |
| FR-AN-002 | The system shall display monthly sales. | Must |
| FR-AN-003 | The system shall identify best-selling products. | Must |
| FR-AN-004 | The system shall display low-stock products. | Must |
| FR-AN-005 | The system shall calculate estimated inventory value. | Should |

## 10. Demand Forecasting

| ID | Requirement | Priority |
|---|---|---|
| FR-AI-001 | The system shall analyse historical daily sales. | Must |
| FR-AI-002 | The forecasting service shall predict demand for seven days. | Must |
| FR-AI-003 | The system shall compare forecasting approaches. | Must |
| FR-AI-004 | The system shall calculate MAE and RMSE. | Must |
| FR-AI-005 | The system shall store generated forecasts. | Must |
| FR-AI-006 | The system shall calculate reorder recommendations. | Must |
| FR-AI-007 | The system shall explain reorder recommendations. | Should |

## 11. Reports

| ID | Requirement | Priority |
|---|---|---|
| FR-REP-001 | Users shall be able to export sales reports as CSV. | Should |
| FR-REP-002 | Users shall be able to export inventory reports as CSV. | Should |
