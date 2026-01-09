import User from "@/models/User";
import { connectMongoDB } from "@/utils/mongodb";
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request) {
  const { token } = await request.json();
  connectMongoDB();
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    resetToken: hashedToken,
    resetTokenExpiry: { $gt: Date.now() },
  });

  if (!user) {
    return new NextResponse("invalid token or expired", { status: 400 });
  }

  return new NextResponse(JSON.stringify(user), {
    status: 200,
  });
}
