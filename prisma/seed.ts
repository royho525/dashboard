import {
  PrismaClient,
  UserStatus,
  OrderStatus,
  PaymentStatus,
  PaymentMethod,
  User,
  Prisma,
} from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { faker } from "@faker-js/faker";
import "dotenv/config";

/* ===============================
   DATA MẪU TỪ USER
================================ */
// Định nghĩa kiểu cho items trong mảng để TypeScript không báo lỗi khi truy cập dynamic key
interface ProductSeedData {
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: Record<string, string>; // Mapping color -> url
}

const predefinedProducts: ProductSeedData[] = [
  {
    name: "Adidas CoreFit T-Shirt",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 39.9,
    sizes: ["s", "m", "l", "xl", "xxl"],
    colors: ["gray", "purple", "green"],
    images: {
      gray: "/products/1g.png",
      purple: "/products/1p.png",
      green: "/products/1gr.png",
    },
  },
  {
    name: "Puma Ultra Warm Zip",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "green"],
    images: { gray: "/products/2g.png", green: "/products/2gr.png" },
  },
  {
    name: "Nike Air Essentials Pullover",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 69.9,
    sizes: ["s", "m", "l"],
    colors: ["green", "blue", "black"],
    images: {
      green: "/products/3gr.png",
      blue: "/products/3b.png",
      black: "/products/3bl.png",
    },
  },
  {
    name: "Nike Dri Flex T-Shirt",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 29.9,
    sizes: ["s", "m", "l"],
    colors: ["white", "pink"],
    images: { white: "/products/4w.png", pink: "/products/4p.png" },
  },
  {
    name: "Under Armour StormFleece",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 49.9,
    sizes: ["s", "m", "l"],
    colors: ["red", "orange", "black"],
    images: {
      red: "/products/5r.png",
      orange: "/products/5o.png",
      black: "/products/5bl.png",
    },
  },
  {
    name: "Nike Air Max 270",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["40", "42", "43", "44"],
    colors: ["gray", "white"],
    images: { gray: "/products/6g.png", white: "/products/6w.png" },
  },
  {
    name: "Nike Ultraboost Pulse ",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 69.9,
    sizes: ["40", "42", "43"],
    colors: ["gray", "pink"],
    images: { gray: "/products/7g.png", pink: "/products/7p.png" },
  },
  {
    name: "Levi’s Classic Denim",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["s", "m", "l"],
    colors: ["blue", "green"],
    images: { blue: "/products/8b.png", green: "/products/8gr.png" },
  },
];

/* ===============================
   1. KHỞI TẠO PRISMA
================================ */

if (!process.env.DATABASE_URL) {
  throw new Error("❌ DATABASE_URL is not defined");
}
const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });

/* ===============================
   TYPE HELPER
================================ */

type ProductWithVariants = Prisma.ProductGetPayload<{
  include: { variants: true };
}>;

/* ===============================
   SEED SCRIPT
================================ */

async function main() {
  console.log(
    "🚀 Đang seeding MariaDB với PrismaClient (IDs đã chuyển sang số Int)..."
  );

  /* -------- DỌN DỮ LIỆU CŨ -------- */
  // Thứ tự xóa quan trọng do ràng buộc khóa ngoại (Foreign Key Constraints)
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  /* -------- USERS -------- */
  // Prisma sẽ tự động xử lý ID Int tự tăng (autoincrement)
  const users: User[] = await Promise.all(
    Array.from({ length: 15 }).map(() =>
      prisma.user.create({
        data: {
          fullName: faker.person.fullName(),
          email: faker.internet.email().toLowerCase(),
          phone: faker.string.numeric(10),
          avatar: faker.image.avatar(),
          status: UserStatus.ACTIVE,
        },
      })
    )
  );

  /* -------- CATEGORIES -------- */
  const categories = await Promise.all(
    ["Sneakers", "T-Shirts", "Jackets", "Pants", "Accessories"].map((name) =>
      prisma.category.create({
        data: {
          name: name,
          description: faker.lorem.sentence(),
        },
      })
    )
  );

  /* -------- PRODUCTS + VARIANTS -------- */
  const allProducts: ProductWithVariants[] = [];

  for (const item of predefinedProducts) {
    const category = faker.helpers.arrayElement(categories);

    const product = await prisma.product.create({
      data: {
        name: item.name,
        categoryId: category.id, // ID ở đây giờ là kiểu number
        shortDescription: item.shortDescription,
        description: item.description,
        price: new Prisma.Decimal(item.price),

        variants: {
          create: item.colors.flatMap((color) => {
            return item.sizes.map((size) => ({
              sku: faker.string.alphanumeric(10).toUpperCase(),
              quantity: faker.number.int({ min: 10, max: 100 }),
              color: color,
              size: size,
              imageUrl:
                item.images[color] || item.images[Object.keys(item.images)[0]],
            }));
          }),
        },
      },
      include: { variants: true },
    });

    allProducts.push(product);
  }

  /* -------- ORDERS + PAYMENT -------- */
  for (let i = 0; i < 15; i++) {
    const user = faker.helpers.arrayElement(users);
    const product = faker.helpers.arrayElement(allProducts);

    if (!product.variants.length) continue;

    const variant = product.variants[0];
    const price = product.price;

    await prisma.order.create({
      data: {
        userId: user.id, // user.id giờ là kiểu number
        status: OrderStatus.SUCCESS,
        totalAmount: price,
        items: {
          create: {
            productVariantId: variant.id, // variant.id giờ là kiểu number
            quantity: 1,
            price,
            subtotal: price,
          },
        },
        payment: {
          create: {
            userId: user.id,
            amount: price,
            status: PaymentStatus.SUCCESS,
            paymentMethod: PaymentMethod.BANK_TRANSFER,
            transactionId: faker.string.alphanumeric(12).toUpperCase(),
          },
        },
      },
    });
  }

  console.log("✨ Seed thành công – Toàn bộ ID đã được chuyển sang kiểu Int!");
}

/* ===============================
   RUN
================================ */

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
