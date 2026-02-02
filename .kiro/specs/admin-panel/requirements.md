# Admin Panel - Requirements

## Overview
Add basic admin functionality to the GrabIt e-commerce platform following MERN stack best practices. The admin panel will allow authorized users to manage products, categories, users, orders, and view sales reports.

## User Stories

### US-1: Admin Authentication
**As an** admin user  
**I want to** log in with admin credentials  
**So that** I can access the admin panel securely

**Acceptance Criteria:**
- Admin can log in using email and password
- System validates admin role from JWT token
- Non-admin users cannot access admin routes
- Admin session persists across page refreshes

### US-2: Product Management
**As an** admin  
**I want to** manage products (create, read, update, delete)  
**So that** I can maintain the product catalog

**Acceptance Criteria:**
- Admin can view all products in a table/list
- Admin can add new products with name, description, price, category, stock, images
- Admin can edit existing product details
- Admin can delete products
- Admin can upload product images
- Admin can manage product stock levels
- Changes reflect immediately on the frontend

### US-3: Category Management
**As an** admin  
**I want to** manage product categories  
**So that** products are properly organized

**Acceptance Criteria:**
- Admin can view all categories
- Admin can create new categories
- Admin can edit category names
- Admin can delete categories (with validation if products exist)
- Categories appear in navigation for users

### US-4: User Management
**As an** admin  
**I want to** view and manage users  
**So that** I can monitor user accounts

**Acceptance Criteria:**
- Admin can view list of all registered users
- Admin can see user details (name, email, registration date)
- Admin can view user order history
- Admin can deactivate/activate user accounts (optional)

### US-5: Order Management
**As an** admin  
**I want to** view and update order status  
**So that** I can process customer orders

**Acceptance Criteria:**
- Admin can view all orders with filters (pending, processing, shipped, delivered)
- Admin can view order details (items, customer, address, payment)
- Admin can update order status
- Admin can mark orders as shipped/delivered
- Status updates are visible to customers

### US-6: Admin Dashboard
**As an** admin  
**I want to** see key metrics and statistics  
**So that** I can monitor business performance

**Acceptance Criteria:**
- Dashboard shows total revenue
- Dashboard shows total orders count
- Dashboard shows total users count
- Dashboard shows total products count
- Dashboard shows recent orders
- Dashboard shows monthly sales chart (optional)

### US-7: Sales Reports
**As an** admin  
**I want to** view sales reports  
**So that** I can analyze business performance

**Acceptance Criteria:**
- Admin can view sales by date range
- Report shows total revenue
- Report shows number of orders
- Report shows top-selling products
- Report can be filtered by date

## Technical Requirements

### Frontend
- Create admin routes under `/admin/*`
- Create AdminRoute component for protected routes
- Create admin pages: Dashboard, Products, Categories, Users, Orders, Reports
- Use existing design system (dark theme with golden accents)
- Responsive layout with sidebar navigation
- Form validation for all inputs

### Backend
- Create `/api/admin/*` routes
- Add admin middleware to verify role
- Create admin controller with methods for:
  - Dashboard stats
  - Product CRUD
  - Category CRUD
  - User management
  - Order management
  - Sales reports
- Validate all inputs
- Handle file uploads for product images

### Database
- Use existing collections: Users, Products, Categories, Orders
- Ensure User model has `role` field (default: 'user', admin: 'admin')
- No new collections needed

### Security
- JWT-based authentication
- Role-based access control (admin only)
- Input validation and sanitization
- Secure file upload handling
- Rate limiting on admin routes

## Design Constraints
- Keep UI minimal and functional
- Use existing color scheme: dark backgrounds (#1a1a1a), golden accents (#FFD700)
- Sidebar navigation on the right side
- No white/black space between navbar and content
- Consistent with existing user-facing pages

## Out of Scope
- Advanced analytics and charts
- Bulk operations
- Export functionality
- Email notifications
- Multi-admin roles/permissions
- Audit logs

## Dependencies
- Existing authentication system
- Existing product/category/order models
- Existing file upload middleware
- React Router for routing
- Redux for state management

## Success Metrics
- Admin can perform all CRUD operations successfully
- Page load time < 2 seconds
- No security vulnerabilities
- Mobile responsive
- Zero data loss during operations
