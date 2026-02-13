'use client';

import { getProducts } from '@/lib/data';
import { ProductCard } from '@/components/products/product-card';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Product } from '@/lib/types';

const categories = [
  'All',
  'T-shirts',
  'Face cap',
  'Mugs',
  'Cups',
  'Bags',
  'Planners',
  'Signages',
  'Accessories',
 
];

const products = [
  
]

export function StorePageContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('name-asc');
  
  const searchParams = useSearchParams();
  const categoryQuery = searchParams.get('category');

  useEffect(() => {
    if (categoryQuery && categories.includes(categoryQuery)) {
      setSelectedCategory(categoryQuery);
    }
  }, [categoryQuery]);

  useEffect(() => {
    async function loadProducts() {
      const allProducts = await getProducts();
      setProducts(allProducts);
    }
    loadProducts();
  }, []);

  useEffect(() => {
    let tempProducts = [...products];

    if (selectedCategory !== 'All') {
      tempProducts = tempProducts.filter(p => p.category === selectedCategory);
    }

    switch (sortOption) {
      case 'name-asc':
        tempProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        tempProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        tempProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        tempProducts.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    setFilteredProducts(tempProducts);
  }, [products, selectedCategory, sortOption]);

  return (
    <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Our Collection
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Explore all the products we have to offer.
        </p>
      </div>
      
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {categories.map(category => (
            <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className='focus:bg-red-700'
            >
                {category}
            </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <aside className="md:col-span-1">
            <div className="sticky top-24 rounded-lg border p-4 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold">Sort By</h3>
                <Select value={sortOption} onValueChange={setSortOption}>
                    <SelectTrigger>
                        <SelectValue placeholder="Sort products" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="name-asc">Name: A to Z</SelectItem>
                        <SelectItem value="name-desc">Name: Z to A</SelectItem>
                        <SelectItem value="price-asc">Price: Low to High</SelectItem>
                        <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </aside>

        <main className="md:col-span-3">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
