import User from "@/models/User";
import { connectMongoDB } from "@/utils/mongodb";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export const POST = async (request) => {
  try {
    await connectMongoDB();
    const {
      fullName,
      email,
      mobile,
      photoUrl,
      address,
      password: pass,
    } = await request.json();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return new NextResponse("Email is already in use", { status: 400 });
    }

    const hashpassword = await bcrypt.hash(pass, 5);

    const newUser = await User.create({
      fullName,
      email,
      password: hashpassword,
      mobile,
      photoUrl,
      address
    });

    const { password, ...user } = newUser._doc;
    return new NextResponse(JSON.stringify(user), { status: 201 });
  } catch (error) {
    return new NextResponse(JSON.stringify(error.message), {
      status: 500 
    });
  }
};


export const PUT = async (request) => {
  try {
    await connectMongoDB();

    const {
      email,
      username,
      newPassword: newPass,
      mobile,
      photoUrl,
    } = await request.json();

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return new NextResponse("User not found", { status: 404 });
    }

    existingUser.username = username || existingUser.username;
    existingUser.mobile = mobile || existingUser.mobile;
    existingUser.photoUrl = photoUrl || existingUser.photoUrl;

    if (newPass) {
      const hashNewPassword = await bcrypt.hash(newPass, 5);
      existingUser.password = hashNewPassword;
    }

    await existingUser.save();

    const { password, ...updatedUser } = existingUser._doc;
    return new NextResponse(JSON.stringify(updatedUser), { status: 200 });
  } catch (error) {
    return new NextResponse(JSON.stringify(error.message), {
      status: 500,
    });
  }
};

