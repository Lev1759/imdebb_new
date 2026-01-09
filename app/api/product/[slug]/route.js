import Product from "@/models/product";
import { connectMongoDB } from "@/utils/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const { slug } = await params;

  try {
    await connectMongoDB();

    const product = await Product.findOne({ slug });

    if (!product) {
      return new NextResponse(
        JSON.stringify({ message: "Product not found" }),
        { status: 404 }
      );
    }

    await Product.findOneAndUpdate({ slug }, { $inc: { viewsCount: 1 } });

    return new NextResponse(JSON.stringify(product), { status: 200 });
  } catch (error) {
    console.error("Error fetching product:", error);
    return new NextResponse(
      JSON.stringify({ message: "Internal server error" }),
      { status: 500 }
    );
  }
}

export async function PUT(req, { params }) {
  await connectMongoDB();

  const { slug } = await params;

  if (!slug) {
    return new NextResponse(JSON.stringify({ message: "Slug is missing" }), {
      status: 400,
    });
  }

  try {
    const body = await req.json();

    const updatedProduct = await Product.findOneAndUpdate(
      { slug },
      { $set: body },
      { new: true }
    );

    if (!updatedProduct) {
      return new NextResponse(
        JSON.stringify({ message: "Product not found" }),
        { status: 404 }
      );
    }

    return new NextResponse(JSON.stringify(updatedProduct), { status: 200 });
  } catch (error) {
    console.error("Error updating product:", error);
    return new NextResponse(
      JSON.stringify({ message: "Internal server error" }),
      { status: 500 }
    );
  }
}
export async function DELETE(req, { params}) {
  await connectMongoDB();

  const { slug } = await params;

  try {
    const product = await Product.findOne({ slug });

    if (!product) {
      return new NextResponse(
        JSON.stringify({ message: "Product not found" }),
        { status: 404 }
      );
    }

    await Product.findOneAndDelete({ slug });

    return new NextResponse(
      JSON.stringify({ message: "Successfully deleted product" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting product:", error);
    return new NextResponse(
      JSON.stringify({ message: "Internal server error" }),
      { status: 500 }
    );
  }
}
