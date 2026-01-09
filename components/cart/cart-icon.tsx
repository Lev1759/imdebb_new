'use client';

import { ShoppingBag, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function CartIcon() {
  const { totalItems, totalPrice } = useCart();

  return (
    <Button asChild variant="ghost" className="relative h-auto flex-col items-start gap-0 p-0">
      <Link href="/cart">
        <div className="flex items-center">
            <ShoppingCart className="h-6 w-6" />
            <div className='flex flex-col items-start ml-2'>
                <span className={cn(
                    "absolute right-0 top-0 flex h-5 w-5 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground",
                     totalItems === 0 && 'hidden'
                )}>
                {totalItems}
                </span>
                <span className="hidden md:flex text-sm text-muted-foreground">Your Cart</span>
               { totalItems > 0 && (  <span className="font-bold text-foreground">
                    ₦{totalPrice.toLocaleString()}
                </span>)}
            </div>
        </div>
        <span className="sr-only">Open cart</span>
      </Link>
    </Button>
  );
}
