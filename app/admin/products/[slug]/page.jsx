"use client";

import AdminProductDetail from "@/components/AdminProductDetail";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const ProductDetailPage = () => {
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

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
      <h1 className="text-3xl font-bold mb-8">Product Details</h1>
      <AdminProductDetail product={product} />
    </div>
  );
};

export default ProductDetailPage;
