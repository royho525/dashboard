# Dashboard Database Schema

## 📋 Tổng Quan

Dashboard của bạn quản lý: Người dùng, Sản phẩm, Danh mục, Đơn hàng/Thanh toán.

---

## 🗄️ ER Diagram

```
┌─────────────┐         ┌──────────────┐         ┌──────────────┐
│    Users    │         │  Categories  │         │   Products   │
├─────────────┤         ├──────────────┤         ├──────────────┤
│ id (PK)     │         │ id (PK)      │         │ id (PK)      │
│ fullName    │         │ name         │         │ name         │
│ email (UQ)  │         │ description  │         │ categoryId   │ ───┐
│ phone       │         │ createdAt    │         │ price        │    │
│ address     │         │ updatedAt    │         │ description  │    │
│ city        │         └──────────────┘         │ createdAt    │    │
│ status      │                                  │ updatedAt    │    │
│ avatar      │                                  └──────────────┘    │
│ createdAt   │                                         ▲             │
│ updatedAt   │                                         │ (FK)        │
└─────────────┘                                         └─────────────┘
      ▲                     ┌──────────────────┐
      │ (FK)                │ ProductVariants  │
      │         ┌───────────├──────────────────┤
      │         │           │ id (PK)          │
      │         │           │ productId (FK)   │
      │         │           │ color            │
      │         │           │ size             │
      │         │           │ sku              │
      │         │           │ quantity         │
      │         │           │ createdAt        │
      │         │           └──────────────────┘
      │         │
      └─────────┼──────────────────────┐
                │                      │
       ┌────────┴──────────┐  ┌────────┴───────────┐
       │     Payments      │  │    OrderItems      │
       ├───────────────────┤  ├────────────────────┤
       │ id (PK)           │  │ id (PK)            │
       │ userId (FK)       │  │ orderId (FK)       │
       │ amount            │  │ productVariantId   │
       │ status            │  │ quantity           │
       │ transactionId     │  │ price              │
       │ paymentMethod     │  │ subtotal           │
       │ createdAt         │  │ createdAt          │
       │ updatedAt         │  └────────────────────┘
       └───────────────────┘           ▲
                                       │ (FK)
                            ┌──────────┴────────┐
                            │      Orders       │
                            ├───────────────────┤
                            │ id (PK)           │
                            │ userId (FK)       │
                            │ status            │
                            │ totalAmount       │
                            │ shippingAddress   │
                            │ notes             │
                            │ createdAt         │
                            │ updatedAt         │
                            └───────────────────┘
```

---

## 📊 Chi Tiết Các Bảng

### 1. **Users**

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  fullName VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(15),
  address TEXT,
  city VARCHAR(50),
  status ENUM('active', 'inactive') DEFAULT 'active',
  avatar VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_email (email),
  INDEX idx_status (status)
);
```

**Dữ liệu mẫu:**

- `fullName`: "John Doe"
- `email`: "johndoe@gmail.com"
- `phone`: "+84123456789"
- `address`: "123 Main Street"
- `city`: "Ho Chi Minh City"
- `status`: "active"

---

### 2. **Categories**

```sql
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_name (name)
);
```

**Dữ liệu mẫu:**

- `name`: "T-shirts", "Shoes", "Accessories", "Bags", "Dresses", "Jackets", "Gloves"

---

### 3. **Products**

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  categoryId UUID NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  shortDescription VARCHAR(255),
  description TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE CASCADE,
  INDEX idx_category (categoryId),
  INDEX idx_price (price),
  FULLTEXT INDEX ft_search (name, description)
);
```

**Dữ liệu mẫu:**

- `name`: "Adidas CoreFit T-Shirt"
- `price`: 39.90
- `shortDescription`: "Lorem ipsum dolor sit amet..."
- `description`: "Lorem ipsum..."

---

### 4. **ProductVariants** (Mới - thay thế cấu trúc colors/sizes)

```sql
CREATE TABLE product_variants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  productId UUID NOT NULL,
  color VARCHAR(50),
  size VARCHAR(10),
  sku VARCHAR(50) UNIQUE NOT NULL,
  quantity INT DEFAULT 0,
  imageUrl VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_product (productId),
  INDEX idx_sku (sku),
  INDEX idx_color_size (color, size)
);
```

**Dữ liệu mẫu:**

- `sku`: "ADIDAS-COREFIT-T-GRAY-M"
- `color`: "gray"
- `size`: "M"
- `quantity`: 25
- `imageUrl`: "/products/1g.png"

---

### 5. **Orders**

```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId UUID NOT NULL,
  status ENUM('pending', 'processing', 'success', 'failed') DEFAULT 'pending',
  totalAmount DECIMAL(12, 2) NOT NULL,
  shippingAddress TEXT,
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (userId),
  INDEX idx_status (status),
  INDEX idx_created (createdAt)
);
```

---

### 6. **OrderItems**

```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  orderId UUID NOT NULL,
  productVariantId UUID NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(12, 2) GENERATED ALWAYS AS (quantity * price) STORED,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (productVariantId) REFERENCES product_variants(id) ON DELETE RESTRICT,
  INDEX idx_order (orderId),
  INDEX idx_variant (productVariantId)
);
```

---

### 7. **Payments** (Xử lý thanh toán từ Orders)

```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  orderId UUID NOT NULL,
  userId UUID NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  status ENUM('pending', 'processing', 'success', 'failed') DEFAULT 'pending',
  transactionId VARCHAR(100) UNIQUE,
  paymentMethod ENUM('credit_card', 'debit_card', 'e_wallet', 'bank_transfer') DEFAULT 'credit_card',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (userId),
  INDEX idx_order (orderId),
  INDEX idx_status (status),
  INDEX idx_created (createdAt)
);
```

---

## 🔗 Quan Hệ (Relationships)

| Bảng 1          | Quan Hệ | Bảng 2          | Ghi Chú                       |
| --------------- | ------- | --------------- | ----------------------------- |
| Users           | 1:N     | Orders          | 1 User có nhiều Orders        |
| Users           | 1:N     | Payments        | 1 User có nhiều Payments      |
| Categories      | 1:N     | Products        | 1 Category có nhiều Products  |
| Products        | 1:N     | ProductVariants | 1 Product có nhiều Variants   |
| Orders          | 1:N     | OrderItems      | 1 Order có nhiều Items        |
| Orders          | 1:1     | Payments        | 1 Order = 1 Payment           |
| ProductVariants | 1:N     | OrderItems      | 1 Variant có nhiều OrderItems |

---

## 📝 Indexes & Optimization

```sql
-- Users Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);

-- Products Indexes
CREATE INDEX idx_products_category ON products(categoryId);
CREATE INDEX idx_products_price ON products(price);
CREATE FULLTEXT INDEX ft_products_search ON products(name, description);

-- ProductVariants Indexes
CREATE INDEX idx_variants_product ON product_variants(productId);
CREATE INDEX idx_variants_sku ON product_variants(sku);
CREATE INDEX idx_variants_color_size ON product_variants(color, size);

-- Orders Indexes
CREATE INDEX idx_orders_user ON orders(userId);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(createdAt);

-- Payments Indexes
CREATE INDEX idx_payments_user ON payments(userId);
CREATE INDEX idx_payments_order ON payments(orderId);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_created ON payments(createdAt);
```

---

## 🔐 Ràng Buộc (Constraints)

### Foreign Key Constraints

- `products.categoryId` → `categories.id` (ON DELETE CASCADE)
- `product_variants.productId` → `products.id` (ON DELETE CASCADE)
- `orders.userId` → `users.id` (ON DELETE CASCADE)
- `order_items.orderId` → `orders.id` (ON DELETE CASCADE)
- `order_items.productVariantId` → `product_variants.id` (ON DELETE RESTRICT)
- `payments.userId` → `users.id` (ON DELETE CASCADE)
- `payments.orderId` → `orders.id` (ON DELETE CASCADE)

### Unique Constraints

- `users.email` (UNIQUE)
- `categories.name` (UNIQUE)
- `product_variants.sku` (UNIQUE)
- `payments.transactionId` (UNIQUE)

---

## 🔄 Prisma Schema

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  fullName  String   @db.VarChar(50)
  email     String   @unique @db.VarChar(100)
  phone     String?  @db.VarChar(15)
  address   String?  @db.Text
  city      String?  @db.VarChar(50)
  status    UserStatus @default(ACTIVE)
  avatar    String?  @db.VarChar(255)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  orders   Order[]
  payments Payment[]

  @@index([email])
  @@index([status])
}

model Category {
  id          String   @id @default(cuid())
  name        String   @unique @db.VarChar(100)
  description String?  @db.Text
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  products Product[]

  @@index([name])
}

model Product {
  id               String   @id @default(cuid())
  name             String   @db.VarChar(255)
  categoryId       String
  price            Decimal  @db.Decimal(10, 2)
  shortDescription String?  @db.VarChar(255)
  description      String?  @db.Text
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  category Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  variants ProductVariant[]

  @@index([categoryId])
  @@index([price])
  @@fulltext([name, description])
}

model ProductVariant {
  id        String   @id @default(cuid())
  productId String
  color     String?  @db.VarChar(50)
  size      String?  @db.VarChar(10)
  sku       String   @unique @db.VarChar(50)
  quantity  Int      @default(0)
  imageUrl  String?  @db.VarChar(255)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  product     Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  orderItems  OrderItem[]

  @@index([productId])
  @@index([sku])
  @@index([color, size])
}

model Order {
  id              String   @id @default(cuid())
  userId          String
  status          OrderStatus @default(PENDING)
  totalAmount     Decimal  @db.Decimal(12, 2)
  shippingAddress String?  @db.Text
  notes           String?  @db.Text
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  user  User @relation(fields: [userId], references: [id], onDelete: Cascade)
  items OrderItem[]
  payment Payment?

  @@index([userId])
  @@index([status])
  @@index([createdAt])
}

model OrderItem {
  id               String   @id @default(cuid())
  orderId          String
  productVariantId String
  quantity         Int
  price            Decimal  @db.Decimal(10, 2)
  subtotal         Decimal  @db.Decimal(12, 2) @default(0)
  createdAt        DateTime @default(now())

  order           Order @relation(fields: [orderId], references: [id], onDelete: Cascade)
  productVariant  ProductVariant @relation(fields: [productVariantId], references: [id], onDelete: Restrict)

  @@index([orderId])
  @@index([productVariantId])
}

model Payment {
  id            String   @id @default(cuid())
  orderId       String   @unique
  userId        String
  amount        Decimal  @db.Decimal(12, 2)
  status        PaymentStatus @default(PENDING)
  transactionId String?  @unique @db.VarChar(100)
  paymentMethod PaymentMethod @default(CREDIT_CARD)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  order Order @relation(fields: [orderId], references: [id], onDelete: Cascade)
  user  User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([orderId])
  @@index([status])
  @@index([createdAt])
}

enum UserStatus {
  ACTIVE
  INACTIVE
}

enum OrderStatus {
  PENDING
  PROCESSING
  SUCCESS
  FAILED
}

enum PaymentStatus {
  PENDING
  PROCESSING
  SUCCESS
  FAILED
}

enum PaymentMethod {
  CREDIT_CARD
  DEBIT_CARD
  E_WALLET
  BANK_TRANSFER
}
```

---

## ⚡ Những Cải Thiện So Với Dashboard Hiện Tại

| Vấn Đề Hiện Tại                | Cải Thiện Đề Xuất              |
| ------------------------------ | ------------------------------ |
| Dữ liệu cứng (mock data)       | Lưu vào database               |
| Colors/sizes là array lỏng lẻo | Dùng ProductVariants với SKU   |
| Không có cấu trúc Orders       | Tạo Order + OrderItems         |
| Payment liên kết yếu với Order | Payment 1:1 với Order          |
| Không có Inventory tracking    | ProductVariant.quantity        |
| Không có Image URL cơ cấu      | ImageUrl per variant           |
| Không có Audit trail           | createdAt/updatedAt everywhere |

---

## 🚀 Bước Tiếp Theo

1. **Chọn Database**: MySQL, PostgreSQL, hoặc MongoDB
2. **Setup Prisma**: `npm install @prisma/client`
3. **Tạo Migration**: `npx prisma migrate dev --name init`
4. **Generate Client**: `npx prisma generate`
5. **Seed Data**: Thêm dữ liệu mẫu
6. **Cập Nhật APIs**: Connect frontend với database

---

## 📞 Notes

- Tất cả ID dùng UUID (scalable hơn auto-increment)
- Timestamps tự động quản lý với `createdAt/updatedAt`
- Indexes tối ưu cho các query thường dùng
- Constraints giữ data integrity
