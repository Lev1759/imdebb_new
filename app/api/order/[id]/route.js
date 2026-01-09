import Order from "@/models/order";
import { connectMongoDB } from "@/utils/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const { id } = params;

  try {
    await connectMongoDB();

    const order = await Order.findById(id)
      .populate("customer")
      .select("-password");

    return new NextResponse(JSON.stringify(order), { status: 200 });
  } catch (error) {
    console.error("Error fetching order:", error);
    return new NextResponse(
      JSON.stringify({ message: "Internal server error" }),
      { status: 500 }
    );
  }
}

export async function PUT(req, { params }) {
  await connectMongoDB();

  const { id } = params; 

  try {
    const body = await req.json();

    const updatedOrder = await Order.findOneAndUpdate(
      { _id: id }, // Fixed query to use correct field `_id`
      { $set: body },
      { new: true }
    );

    if (!updatedOrder) {
      return new NextResponse(
        JSON.stringify({ message: "Order not found" }),
        { status: 404 }
      );
    }

    return new NextResponse(JSON.stringify(updatedOrder), { status: 200 });
  } catch (error) {
    console.error("Error updating order:", error);
    return new NextResponse(
      JSON.stringify({ message: "Internal server error" }),
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params, headers }) {
  await connectMongoDB();

  const { id } = params; // Fixed destructuring to use correct variable name `_id`

  try {
    const order = await Order.findOne({ _id: id }); // Fixed query to use correct field `_id`

    if (!order) {
      return new NextResponse(
        JSON.stringify({ message: "Order not found" }),
        { status: 404 }
      );
    }

    await Order.findByIdAndDelete(id);

    return new NextResponse(
      JSON.stringify({ message: "Successfully deleted order" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting order:", error);
    return new NextResponse(
      JSON.stringify({ message: "Internal server error" }),
      { status: 500 }
    );
  }
}
