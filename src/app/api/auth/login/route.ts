import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { sign } from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const secrectAcess = "secretKey";
const secrectRefresh = "secretKeyRefresh";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  //Tìm user theo email
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return NextResponse.json({ message: "Email not found" }, { status: 401 });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 402 },
    );
  }
  const accessToken = sign(
    { id: user.id, email: user.email, name: user.fullName, role: user.role },
    secrectAcess,
    {
      expiresIn: "10m",
    },
  );

  const refreshToken = sign(
    { id: user.id, email: user.email, name: user.fullName, role: user.role },
    secrectRefresh,
    { expiresIn: "7d" },
  );

  const cookieStore = await cookies();
  cookieStore.set("access_token", accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 10,
  });

  cookieStore.set("refresh_token", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ message: "Login success" }, { status: 200 });
}
