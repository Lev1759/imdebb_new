import type { Product } from '@/lib/types';
import { ProductCard } from './product-card';

interface YouMightAlsoLikeProps {
  products: Product[];
}

export function YouMightAlsoLike({ products }: YouMightAlsoLikeProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            You Might Also Like
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Discover other products you may be interested in.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
