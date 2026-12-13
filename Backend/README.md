# Ecommerce Store API

خادم REST باستخدام Express وPostgreSQL. التسجيل يتطلب تأكيد البريد، وتُدار جلسات الدخول عبر access token وrefresh token داخل cookie آمنة من JavaScript.

## الإعداد والتشغيل

1. ثبّت Node.js 20 أو أحدث وPostgreSQL.
2. من جذر المشروع، انتقل إلى مجلد Backend وثبّت الحزم:

   ```bash
   cd Backend
   npm install
   ```

3. انسخ `.env.example` إلى `.env`، ثم أدخل بيانات قاعدة البيانات ومفاتيح JWT وSMTP الحقيقية. مع Gmail استخدم App Password. لا ترفع `.env` إلى Git.
4. أنشئ قاعدة البيانات، ثم نفّذ الترحيلات وشغّل الخادم:

   ```bash
   npm run migrate
   npm run dev
   ```

شغّل الواجهة على `http://127.0.0.1:5173` ليتوافق عنوانها مع cookie الجلسة المحلية. العنوان الافتراضي للـAPI هو `http://127.0.0.1:8000`.

## مسارات API

| الطريقة | المسار | المصادقة | الغرض |
|---|---|---|---|
| GET | `/` | لا | فحص حالة الخادم |
| POST | `/auth/register` | لا | إنشاء حساب وإرسال رمز تحقق |
| POST | `/auth/verify-email` | لا | تأكيد البريد بالرمز |
| POST | `/auth/send-verification-code` | لا | إعادة إرسال الرمز |
| POST | `/auth/login` | لا | تسجيل الدخول وإرجاع access token وضبط refresh cookie |
| POST | `/auth/refresh` | cookie | تدوير refresh token وإصدار access token جديد |
| POST | `/auth/logout` | cookie | إلغاء refresh token ومسح cookie |
| GET | `/auth/me` | Bearer access token | جلب الحساب الحالي |
| PATCH | `/auth/change-password` | Bearer access token | تغيير كلمة المرور وإلغاء الجلسات |
| POST | `/auth/forgot-password` | لا | طلب رابط إعادة تعيين كلمة المرور |
| POST | `/auth/reset-password` | لا | تعيين كلمة مرور جديدة برمز صالح |
| GET/PATCH/DELETE | `/users/me` | Bearer access token | قراءة أو تعديل أو حذف الحساب الحالي |
| GET | `/users` | Admin | قائمة المستخدمين مع pagination |
| GET | `/users/:id` | Admin | قراءة مستخدم |
| PATCH | `/users/:id/role` | Admin | تغيير دور مستخدم |
| POST | `/seller` | Bearer access token | إرسال طلب إنشاء متجر |
| GET | `/seller/me` | Seller | قراءة ملف المتجر |
| PATCH | `/seller/me` | Seller معتمد | تعديل ملف المتجر |
| GET | `/seller` | Admin | قائمة المتاجر |
| PATCH | `/seller/:id/status` | Admin | اعتماد المتجر أو تعليقه أو رفضه |
| GET | `/products/:id` | لا | عرض منتج |
| POST | `/products` | Seller معتمد | إضافة منتج |
| GET | `/products/seller/me` | Seller معتمد | منتجات المتجر الحالي |
| PATCH/DELETE | `/products/:id` | Seller معتمد، مع ملكية المنتج | تعديل أو تعطيل منتج |
| GET | `/categories` و`/categories/tree` | لا | قائمة التصنيفات أو الشجرة |
| POST | `/categories` | Admin | إضافة تصنيف |
| GET | `/cart` | Bearer access token | قراءة السلة |
| POST | `/cart/items` | Bearer access token | إضافة منتج للسلة |
| PATCH/DELETE | `/cart/items/:id` | Bearer access token | تعديل أو إزالة عنصر |
| DELETE | `/cart` | Bearer access token | تفريغ السلة |
| POST | `/orders` | Bearer access token | إنشاء طلب من السلة |
| GET | `/orders` و`/orders/:id` | Bearer access token | طلبات المستخدم وتفاصيل طلبه |
| POST | `/orders/:id/cancel` | Bearer access token | إلغاء طلب قابل للإلغاء |
| GET | `/orders/seller/me` و`/orders/seller/me/:id` | Seller معتمد | طلبات المتجر وتفاصيل طلب |
| PATCH | `/orders/seller/me/:id/status` | Seller معتمد | تحديث حالة طلب المتجر |
| GET/POST | `/addresses` | Bearer access token | قائمة العناوين أو إضافة عنوان |
| GET/PATCH/DELETE | `/addresses/:id` | Bearer access token، مع ملكية العنوان | قراءة أو تعديل أو حذف عنوان |
| PATCH | `/addresses/:id/default` | Bearer access token | تعيين العنوان الافتراضي |
| GET | `/api/brands` | لا | قائمة العلامات النشطة مع pagination (`page`, `limit`) |
| GET | `/api/brands/:id` و`/api/brands/slug/:slug` | لا | قراءة علامة نشطة |
| POST/PATCH/DELETE | `/api/brands` و`/api/brands/:id` | Admin | إنشاء العلامات وتعديلها وحذفها |
| POST | `/api/payments` | Bearer access token | إنشاء دفعة للطلب الحالي المملوك للمستخدم |
| GET | `/api/payments` و`/api/payments/:id` | المستخدم صاحب الدفعة أو Admin | عرض الدفعات مع pagination |
| POST | `/api/payments/:id/refund` | Admin | تسجيل استرداد كامل لدفعة مدفوعة |
| GET/POST | `/api/products/:productId/reviews` | Public / Bearer access token | قراءة التقييمات المعتمدة أو إضافة تقييم بعد شراء مُسلّم |
| GET/PATCH/DELETE | `/api/reviews/:id` | Public read / صاحب التقييم أو Admin | قراءة تقييم معتمد أو إدارة تقييم المستخدم |
| GET | `/api/admin/reviews` | Admin | قائمة التقييمات للمراجعة |
| PATCH | `/api/admin/reviews/:id/approve` أو `/reject` | Admin | اعتماد تقييم أو رفضه |
| DELETE | `/api/admin/reviews/:id` | Admin | حذف أي تقييم |
| GET | `/api/wishlist` | Bearer access token | قائمة رغبات المستخدم الحالي مع pagination |
| POST | `/api/wishlist/:productId` | Bearer access token | إضافة منتج نشط لقائمة الرغبات |
| DELETE | `/api/wishlist/:productId` | Bearer access token | حذف منتج من قائمة المستخدم |
| DELETE | `/api/wishlist` | Bearer access token | إفراغ قائمة المستخدم الحالي |

دفعات الدفع عند الاستلام تبدأ بحالة `pending` وتصبح `paid` عند توصيل كل أجزاء الطلب. طلب الاسترداد يسجل عملية تمت خارج النظام؛ لا يوجد تكامل مع بوابة دفع حاليًا.

كل الطلبات التي تحتوي جسمًا تستخدم `Content-Type: application/json`. تعيين الدور يتم من الخادم؛ لا يقبل التسجيل دورًا يرسله العميل.

المسارات المحمية تستخدم `Authorization: Bearer <accessToken>`. طلبات `/auth/refresh` و`/auth/logout` و`/auth/change-password` تحتاج أيضًا ترويسة `Origin` المطابقة لـ`FRONTEND_URL`؛ في Postman أضف `Origin: http://127.0.0.1:5173`، واحتفظ بـcookie التي يعيدها تسجيل الدخول.
