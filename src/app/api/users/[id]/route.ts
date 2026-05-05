import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const userId = parseInt(id, 10);
  await prisma.user.delete({
    where: {
      id: userId,
    },
  });
  return NextResponse.json({ message: "User has been deleted" });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const userId = parseInt(id, 10);
  const body = await req.json();
  const user = await prisma.user.update({
    where: { id: userId },
    data: body,
  });
  return NextResponse.json({ message: "User has been updated", data: user });
}
