import User from "@/models/User";
import { connectMongoDB } from "@/utils/mongodb";
import { NextResponse } from "next/server";
import crypto from "crypto";
import nodemailer from "nodemailer";


export async function POST(request) {
  connectMongoDB();

  const { email } = await request.json()
  const existingUser = await User.findOne({ email });

  if (!existingUser) {
    return new NextResponse("Email doesn't exist", { status: 400 });
  }
  const resetToken = crypto.randomBytes(20).toString("hex");
  const forgotPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");


const forgotPasswordTokenExpiry = Date.now() + 3600000;

existingUser.resetToken = forgotPasswordToken;
existingUser.resetTokenExpiry = forgotPasswordTokenExpiry;
const resetUrl = `${process.env.NEXTAUTH_URL}/auth/update/${resetToken}`;

console.log(resetUrl);


const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const mailOptions = {
    from: "levis1759@gmail.com",
    to: email,
    subject: "Reset your password",
    html: `<p>Click on this link <a href="${process.env.NEXTAUTH_URL}/auth/update/${resetToken}">reset my password</a> to reset your password now</p>`
  };

 transport.sendMail(mailOptions).then(() => {
    return new NextResponse("Reset password mail sent.", {status: 200});
 }).catch(async (error) => {
    existingUser.resetToken = undefined;
    existingUser.resetTokenExpiry = undefined;
    await existingUser.save();

    return new NextResponse(" Failed sending email. Try again", {status: 400});

 });

 try {
    await existingUser.save();
    return new NextResponse("Email is sent for resetting password.", {status: 200})
 } catch (error) {
    return new NextResponse(error, {status: 500})
 }
 
};
