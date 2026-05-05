import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
const secrect = new TextEncoder().encode(process.env.JWT_SECRET || "secretKey");

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const access_token = req.cookies.get("access_token")?.value;
  const isAdminRoute =
    pathname.startsWith("/products") || pathname.startsWith("/api/products");

  if (isAdminRoute) {
    if (!access_token) {
      if (pathname.startsWith("/api")) {
        return NextResponse.json(
          { message: "You don't login  " },
          { status: 401 },
        );
      }

      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", req.url);
      return NextResponse.redirect(loginUrl);
    }
    try {
      const { payload } = await jwtVerify(access_token, secrect);
      if (pathname.startsWith("/products") && payload.role !== "USER") {
        return NextResponse.redirect(new URL("/login", req.url));
      }
    } catch (error) {
      console.error("Middleware Auth Error:", error);

      if (pathname.startsWith("/api/")) {
        return NextResponse.json(
          { message: "Phiên đăng nhập hết hạn" },
          { status: 401 },
        );
      }
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/products/:path*"],
};
