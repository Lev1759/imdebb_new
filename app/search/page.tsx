'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { searchProducts } from '@/lib/data';
import { ProductCard } from '@/components/products/product-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import type { Product } from '@/lib/types';

function SearchComponent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const performSearch = async () => {
      if (initialQuery) {
        setLoading(true);
        const searchResults = await searchProducts(initialQuery);
        setResults(searchResults);
        setLoading(false);
      } else {
        setResults([]);
      }
    };
    performSearch();
  }, [initialQuery]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">Search Products</h1>
        <form onSubmit={handleSearch} className="mt-6 flex w-full items-center space-x-2">
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. 'headphones' or 'backpack'"
            className="h-12 flex-1 text-lg"
          />
          <Button type="submit" size="lg">
            <Search className="mr-2 h-5 w-5" />
            Search
          </Button>
        </form>
      </div>

      <div>
        {loading ? (
          <p className="text-center text-muted-foreground">Searching...</p>
        ) : initialQuery ? (
          <>
            <h2 className="mb-8 text-2xl font-bold">
              {results.length} result{results.length !== 1 ? 's' : ''} for "{initialQuery}"
            </h2>
            {results.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="text-lg text-muted-foreground">No products found. Try a different search term.</p>
              </div>
            )}
          </>
        ) : (
           <div className="py-20 text-center">
             <p className="text-lg text-muted-foreground">Enter a search term above to find products.</p>
           </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading search...</div>}>
            <SearchComponent />
        </Suspense>
    )
}
