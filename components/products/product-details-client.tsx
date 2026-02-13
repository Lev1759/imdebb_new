'use client';

import { AddToCart } from '@/components/products/add-to-cart';
import { ProductImages } from '@/components/products/product-images';
import { useUserActivity } from '@/hooks/use-user-activity';
import { useEffect } from 'react';
import type { Product } from '@/lib/types';
import parser from "html-react-parser";

interface ProductDetailsClientProps {
  product: Product;
}

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const { addViewedProduct } = useUserActivity();

  useEffect(() => {
    addViewedProduct(product);
  }, [product, addViewedProduct]);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        <ProductImages photoUrls={product.photoUrls} alt={product.name} />
        <div className="flex flex-col justify-center">
          <div className="space-y-4">
            <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              {product.name}
            </h1>
            {/* <p className="text-3xl font-bold text-primary">₦{product.price.toLocaleString()}</p> */}
            <div className="ProseMirror whitespace-pre-line max-w-none text-muted-foreground text-sm">
                        {product?.description && typeof product.description === "string"
                          ? parser(product.description)
                          : "No description available"}
                      </div>
            <AddToCart product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
