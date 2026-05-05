import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const products = await prisma.product.findMany({
    include: {
      variants: true,
    },
  });
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  try {
    const {
      name,
      shortDescription,
      description,
      price,
      category,
      colors,
      sizes,
      image,
    } = await req.json();
    // 1. Tạo Product mới
    // Chúng ta sẽ dùng 'connectOrCreate' để nếu Category chưa có thì nó tự tạo mới
    const product = await prisma.product.create({
      data: {
        name,
        shortDescription,
        description,
        price,
        category: {
          connectOrCreate: {
            where: { name: category },
            create: { name: category },
          },
        },
        // 2. Tự động tạo các biến thể (Variants) dựa trên Colors và Sizes đã chọn
        variants: {
          create: colors.flatMap((color: string) =>
            sizes.map((size: string) => ({
              color,
              size,
              sku: `${name.substring(0, 3)}-${color}-${size}-${Math.floor(Math.random() * 1000)}`.toUpperCase(),
              imageUrl: image?.[color] || null, // Gán link ảnh từ UploadThing vào đây
              quantity: 10, // Số lượng mặc định
            })),
          ),
        },
      },
      include: {
        variants: true,
        category: true,
      },
    });
    return NextResponse.json(
      { message: "Product created successfully", data: product },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { message: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { ids } = await req.json();

    // Phải chuyển sang số (number) vì Schema là Int
    const numericIds = ids.map((id: string | number) => Number(id));

    await prisma.product.deleteMany({
      where: {
        id: {
          in: numericIds,
        },
      },
    });

    return NextResponse.json({ message: "Products deleted successfully!" });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error deleting products", error: error.message },
      { status: 500 },
    );
  }
}
