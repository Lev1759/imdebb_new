import { getProductBySlug, getProducts } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProductDetailsClient } from '@/components/products/product-details-client';
import type { Metadata } from 'next';
import type { Product } from '@/lib/types';
import { SimilarProducts } from '@/components/products/similar-products';
import { YouMightAlsoLike } from '@/components/products/you-might-also-like';

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Product not found',
    };
  }

  return {
    title: `${product.name} | Babakay`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        {
          url: product.photoUrls[0],
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product: Product | undefined = await getProductBySlug(params.slug);
  
  if (!product) {
    notFound();
  }
  
  const allProducts = await getProducts();
  const similarProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id);
  const complementaryProducts = allProducts.filter(p => p.category !== product.category).sort(() => 0.5 - Math.random()).slice(0, 4);


  return (
    <>
      <ProductDetailsClient product={product} />
      <SimilarProducts products={similarProducts} />
      <YouMightAlsoLike products={complementaryProducts} />
    </>
  );
}
