import Product from "@/models/product";
import { connectMongoDB } from "@/utils/mongodb";
import { NextResponse } from "next/server";


export async function POST(request) {
  await connectMongoDB();

  try {
    const body = await request.json();

    const newProduct = await Product.create(body);
    return new NextResponse(JSON.stringify(newProduct), { status: 201 });
    
  } catch (error) {
    console.error("Error creating product:", error);
    return new NextResponse(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
}

export async function GET() {
  try {
    await connectMongoDB();

    const products = await Product.find({}).sort({ createdAt: -1 });
    return new NextResponse(JSON.stringify(products), { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return new NextResponse(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
}

export async function PUT(request) {
  await connectMongoDB();

  try {
    const { slug } = request.params;
    const { status } = await request.json();

    const updatedProduct = await Product.findOneAndUpdate(
      { slug },
      { $set: { status } },
      { new: true }
    );

    if (!updatedProduct) {
      throw new Error("Product not found");
    }

    return new NextResponse(JSON.stringify(updatedProduct), { status: 200 });
  } catch (error) {
    console.error("Error updating product:", error);
    return new NextResponse(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await connectMongoDB();

    const { slug } = request.params;

    const deletedProduct = await Product.findOneAndDelete({ slug });

    if (!deletedProduct) {
      throw new Error("Product not found");
    }

    return new NextResponse(
      JSON.stringify({ message: "Successfully deleted product" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting product:", error);
    return new NextResponse(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
}
