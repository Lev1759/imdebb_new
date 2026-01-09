"use client";

import { ProductForm } from "@/components/product-form";
import { notFound, useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditProductPage() {
  const params = useParams();
  const slug = params.slug;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  console.log("Product detail:", product);

  useEffect(() => {
    if (!slug) return;
    const fetchProduct = async (slug) => {
      try {
        const response = await fetch(`/api/product/${slug}`);
        if (!response.ok) {
          throw new Error("Product not found");
        }
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      }
    };
    fetchProduct(slug);
  }, [slug]);

  //   if (!slug) {
  //     notFound();
  //   }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <h1 className="font-headline text-2xl font-bold">Edit Product</h1>
      </div>
      <ProductForm product={product} />
    </div>
  );
}
