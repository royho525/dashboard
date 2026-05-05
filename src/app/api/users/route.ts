import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const users = await prisma.user.findMany({
    orderBy: {
      id: "desc", // Mới nhất lên đầu
    },
  });
  return NextResponse.json(users);
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    const user = await prisma.user.create({
      data: data,
    });

    return NextResponse.json(
      { message: "User has created!", data: user },
      { status: 201 },
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error creating user", error: error.message },
      { status: 400 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { ids } = await req.json();

    // Phải chuyển sang số (number) vì Schema của mình là Int
    const numericIds = ids.map((id: string | number) => Number(id));

    await prisma.user.deleteMany({
      where: {
        id: {
          in: numericIds,
        },
      },
    });

    return NextResponse.json({ message: "Users deleted successfully!" });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error deleting users", error: error.message },
      { status: 500 },
    );
  }
}
