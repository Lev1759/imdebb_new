import type { Product } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import parser from "html-react-parser";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-lg shadow-sm transition-all hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="group block">
        <CardHeader className="p-0">
          <div className="relative h-48 lg:h-64 w-full overflow-hidden">
            <Image
              src={product?.photoUrls[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="product image"
            />
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-2 lg:p-4">
          <CardTitle className="font-headline text-sm lg:text-xl font-bold leading-tight">
            {product.name}
          </CardTitle>
          <CardDescription className="mt-2">
            <div className="ProseMirror max-w-none text-muted-foreground text-xs line-clamp-1">
              {product?.description && typeof product.description === "string"
                ? parser(product.description)
                : "No description available"}
            </div>
          </CardDescription>
        </CardContent>
      </Link>
      <CardFooter className="flex flex-col lg:flex-row items-start justify-between p-2 lg:p-4 pt-0">
        {/* <p className="text-sm lg:text-lg font-semibold text-primary">
          ₦{product.price.toLocaleString()}
        </p> */}
        <Button
          asChild
          variant="secondary"
          size="sm"
          className="text-sm lg:text-lg px-3 lg-px-6 py-1 mt-1 bg-red-200 hover:bg-red-300 focus-visible:bg-red-400"
        >
          <Link href={`/products/${product.slug}`}>Place order</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
