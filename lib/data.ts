
import type { Product } from './types';


export async function getAllProducts() {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`);
    }

    const rawProducts = await response.json();
    return rawProducts;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

const cachedProduct = await getAllProducts();
const products: Product[] = cachedProduct.map((item, index) => {
    return {
      id: `${item.id}-${index}`,
      name: item.name,
      slug: item.slug,
      description: item.description,
      price: parseFloat(item.price),
      photoUrls: item?.photoUrls,
      category: item?.category,
    };
  })


export async function getProducts(): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return products.find(p => p.slug === slug);
}

export async function searchProducts(query: string): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  if (!query) return [];
  const lowerCaseQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerCaseQuery) ||
    p.description.toLowerCase().includes(lowerCaseQuery) ||
    p.category.toLowerCase().includes(lowerCaseQuery)
  );
}
