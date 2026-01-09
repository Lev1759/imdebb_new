'use client';

import { useUserActivity } from '@/hooks/use-user-activity';
import { ProductCard } from './product-card';

export function PreviouslyViewedProducts() {
  const { viewedProducts } = useUserActivity();

  if (viewedProducts.length === 0) {
    return null;
  }

  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Previously Viewed
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            You might be interested in these items again.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {viewedProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
