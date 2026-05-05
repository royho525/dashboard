import { prisma } from "@/lib/prisma";
import { sign, verify } from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get("refresh_token")?.value;
  if (!refreshToken) {
    return NextResponse.json({ message: "No refresh token" }, { status: 401 });
  }
  const payload = verify(refreshToken, "secretKeyRefresh") as {
    id: number;
    email: string;
    name: string;
  };
  const user = await prisma.user.findUnique({
    where: { id: payload.id },
  });

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 401 });
  }

  const newAccessToken = sign(
    { id: user.id, email: user.email, name: user.fullName },
    "secretKey",
    {
      expiresIn: "10m",
    },
  );

  const cookieStore = await cookies();
  cookieStore.set("access_token", newAccessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 10,
  });

  return NextResponse.json(
    { message: "Refresh token success" },
    { status: 200 },
  );
}
