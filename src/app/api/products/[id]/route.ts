import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const productId = parseInt(id, 10);
  await prisma.product.delete({
    where: {
      id: productId,
    },
  });
  return NextResponse.json({ message: "Product has been deleted" });
}
