import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, createSessionToken, verifyAdminPassword } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const password = String(body.password || "");
    if (!verifyAdminPassword(password)) {
      return NextResponse.json({ error: "Invalid administrator password." }, { status: 401 });
    }
    const token = createSessionToken();
    const response = NextResponse.json({ authenticated: true });
    const isHttps =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 400 });
  }
}
