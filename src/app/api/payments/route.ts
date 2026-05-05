import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const payments = await prisma.payment.findMany({
    include: {
      user: true,
    },
  });
  return NextResponse.json(payments);
}

export async function DELETE(req: NextRequest) {
  try {
    const { ids } = await req.json();
    const numericIds = ids.map((id: string | number) => Number(id));
    await prisma.payment.deleteMany({
      where: {
        id: {
          in: numericIds,
        },
      },
    });
    return NextResponse.json({ message: "Payments deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete payments" },
      { status: 500 },
    );
  }
}
