import User from "@/models/User";
import { connectMongoDB } from "@/utils/mongodb";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";


export async function POST(request) {
 const { password, email } = await request.json()

  await connectMongoDB();

    const existingUser = await User.findOne({email});
    const hashedPassword = await bcrypt.hash(password, 5);

    existingUser.password = hashedPassword;
   
    existingUser.resetToken = undefined;
    existingUser.resetTokenExpiry = undefined;

   try {
    await existingUser.save();
    return new NextResponse("Password updated", {status: 200})
 
   } catch (error) {
    return new NextResponse(error, {status: 500});
   }
}