import Order from "@/models/order";
import { verifyJwtToken } from "@/utils/jwt";
import { connectMongoDB } from "@/utils/mongodb";
import { NextResponse } from "next/server";

export async function POST(request) {
  await connectMongoDB();

  const accessToken = request.headers.get("authorization");

  if (!accessToken) {
    return new NextResponse(
      JSON.stringify({ error: "No authorization token provided" }),
      { status: 401 }
    );
  }

  const token = accessToken.split(" ")[1];

  const decodedToken = verifyJwtToken(token);

  if (!decodedToken) {
    return new NextResponse(
      JSON.stringify({ error: "Unauthorized: Wrong or expired token" }),
      { status: 403 }
    );
  }

  try {
    const { _id: customer } = decodedToken; 

    const body = await request.json();

    const newOrder = await Order.create({ ...body, customer });
    return new NextResponse(JSON.stringify(newOrder), { status: 201 });
    
  } catch (error) {
    console.error("Error creating order:", error);
    return new NextResponse(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
}

export async function GET() {
  try {
    await connectMongoDB();

    const order = await Order.find().populate("customer").select("-password");
    return new NextResponse(JSON.stringify(order), { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return new NextResponse(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
}
