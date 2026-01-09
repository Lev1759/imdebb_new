"use client";

import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateItemQuantity,
    totalPrice,
    totalItems,
    clearCart,
  } = useCart();
  const { data: session } = useSession();
  const router = useRouter();

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (!session?.user) {
      alert("You must be signed in to make an order");
      router.push("/auth/login/return");
      return;
    }

    try {
      const url = `/api/order`;
      const customer = session?.user?._id;
      const orderStatus = "Pending";

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.user?.accessToken}`,
        },
        body: JSON.stringify({
          orderItems: items.map((item) => ({
            slug: item.slug,
            name: item.name,
            photoUrls: item?.photoUrls[0],
            price: item.price,
            quantity: item.quantity,
          })),
          customer,
          totalPrice,
          orderStatus,
        }),
      });

      const order = await response.json();

      if (response.ok) {
        toast("Order placed successfully", {
          description: "Your order has been placed successfully",
        });
        router.push(`/order/${order._id}`);
        clearCart();
      }
    } catch (error) {
      console.error("Error placing order:", error);
      toast("Order failed", {
        description: "Your order could not be placed, please try again later",
      });
    }
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-20">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Your Cart
        </h1>
      </div>
      <form onSubmit={handleSubmitOrder}>
        {items.length === 0 ? (
          <Card className="py-20 text-center">
            <CardContent className="flex flex-col items-center gap-4">
              <ShoppingBag className="h-16 w-16 text-muted-foreground" />
              <h2 className="text-2xl font-semibold">Your cart is empty</h2>
              <p className="text-muted-foreground">
                Looks like you haven't added anything to your cart yet.
              </p>
              <Button asChild>
                <Link href="/store">Start Shopping</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <Card>
                <CardContent className="p-0">
                  <ul className="divide-y">
                    {items.map((item) => (
                      <li key={item.id} className="flex items-center gap-4 p-4">
                        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
                          <Image
                            src={item.photoUrls[0]}
                            alt={item.name}
                            fill
                            className="object-cover"
                            data-ai-hint="product image"
                          />
                        </div>
                        <div className="flex-1">
                          <Link
                            href={`/products/${item.slug}`}
                            className="font-semibold hover:underline"
                          >
                            {item.name}
                          </Link>
                          <p className="text-sm text-muted-foreground">
                            ₦{item.price.toLocaleString()}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() =>
                                updateItemQuantity(item.id, item.quantity - 1)
                              }
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() =>
                                updateItemQuantity(item.id, item.quantity + 1)
                              }
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            ₦{(item.price * item.quantity).toLocaleString()}
                          </p>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="mt-2 text-muted-foreground hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="md:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    Order Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>₦{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    {/* <span>Free</span> */}
                  </div>
                  <div className="flex justify-between border-t pt-4 font-bold">
                    <span>Total</span>
                    <span>₦{totalPrice.toLocaleString()}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button size="lg" className="w-full">
                    Place Order
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
