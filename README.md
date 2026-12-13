# E-Commerce Platform

منصة تجارة إلكترونية متكاملة مصممة لتوفير تجربة شراء وإدارة منتجات قابلة للتوسع، مع دعم نظام **Sellers** وإدارة الطلبات والمدفوعات والمراجعات وقوائم الرغبات.

تم بناء الـBackend باستخدام **Node.js وExpress.js وPostgreSQL** مع التركيز على الأمان، الأداء، قابلية التوسع، وفصل المسؤوليات بين طبقات التطبيق.

## Core Features

### Authentication & Authorization

* User registration and login
* Email verification
* Access Token + Refresh Token
* Secure HttpOnly refresh cookies
* Password reset
* Change password
* Logout and refresh-token rotation
* Role-based authorization

### Users

* إدارة بيانات المستخدم
* تحديث الحساب
* حذف الحساب
* إدارة عناوين المستخدم

### Sellers

* دعم نظام Sellers
* ربط Sellers بالمستخدمين
* إدارة منتجات Seller
* فصل صلاحيات Seller عن User وAdmin

### Products

* إنشاء وإدارة المنتجات
* ربط المنتجات بالـCategories والـBrands
* دعم المنتجات الخاصة بالـSellers
* البحث وعرض تفاصيل المنتجات
* إدارة حالة المنتج

### Categories & Brands

* إدارة Categories
* دعم Subcategories باستخدام hierarchical structure
* إدارة Brands
* ربط المنتجات بالـCategories والـBrands

### Shopping & Orders

* إنشاء الطلبات
* إدارة Order Items
* ربط الطلبات بالمستخدمين والعناوين
* إدارة حالات الطلب
* حماية ملكية الطلبات

### Payments

* دعم Payment lifecycle
* Cash on Delivery
* ربط Payments بالـOrders
* Payment statuses
* Refund support
* تصميم قابل لإضافة Online Payment Gateway مستقبلًا

### Reviews

* تقييم المنتجات من 1 إلى 5
* كتابة وتعديل وحذف Reviews
* Verified Purchase
* منع المستخدم من تقييم نفس المنتج أكثر من مرة
* Admin moderation
* حساب متوسط تقييم المنتج وعدد المراجعات

### Wishlist

* إضافة المنتجات إلى Wishlist
* حذف المنتجات
* عرض Wishlist الخاصة بالمستخدم
* منع المنتجات المكررة
* حماية المستخدم من الوصول إلى Wishlist الخاصة بمستخدم آخر

## Security

الأمان يعتبر جزءًا أساسيًا من تصميم المشروع، ويشمل:

* JWT Authentication
* Refresh Token Rotation
* HttpOnly Cookies
* Password Hashing
* Request Validation باستخدام Zod
* Role-Based Authorization
* IDOR Protection
* Ownership Validation
* Rate Limiting
* CORS Protection
* Helmet Security Headers
* حماية البيانات الحساسة
* Centralized Error Handling

## Architecture

المشروع يعتمد على فصل المسؤوليات بين:

```text
Routes
   ↓
Middleware
   ↓
Validators
   ↓
Controllers
   ↓
Services
   ↓
Database
```

بحيث تكون الـControllers مسؤولة عن التعامل مع HTTP requests والـresponses، بينما يتم وضع الـBusiness Logic داخل الـServices.

## Database

يستخدم المشروع **PostgreSQL** مع **Knex.js** لإدارة:

* Users
* Sellers
* Products
* Categories
* Brands
* Addresses
* Orders
* Order Items
* Payments
* Reviews
* Wishlist
* Refresh Tokens

مع استخدام:

* Foreign Keys
* Unique Constraints
* Indexes
* Database Transactions
* Migrations

للحفاظ على سلامة البيانات وقابلية التوسع.

## Performance

تم تصميم الـBackend مع التركيز على الأداء من خلال:

* Efficient SQL Queries
* Proper Indexing
* Database Transactions
* تجنب N+1 Queries
* Pagination عند الحاجة
* جلب البيانات المطلوبة فقط
* فصل العمليات الثقيلة عن HTTP layer

## Scalability

الـarchitecture مصممة بحيث يمكن إضافة features مستقبلية بدون إعادة بناء النظام، مثل:

* Online Payment Gateways
* Coupons & Discounts
* Product Variants
* Notifications
* Advanced Seller Dashboard
* Admin Dashboard
* Shipping Providers
* Advanced Search
* Analytics
* Order Tracking

الهدف من المشروع ليس مجرد بناء CRUD APIs، وإنما إنشاء **Production-oriented E-Commerce Backend** قابل للتوسع والصيانة وإضافة features جديدة مع الحفاظ على الأمان والأداء.
