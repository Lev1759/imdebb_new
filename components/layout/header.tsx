"use client";

import Link from "next/link";
import { Search, User, Menu, Boxes } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartIcon } from "@/components/cart/cart-icon";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";

const categories = [
  "All Categories",
  "T-shirts",
  "Face-cap",
  "Mugs",
  "Diarys",
  "Cups",
  "Water Bottles",
  "Bags",
  "Planners",
];

export function Header() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const { data: session, status } = useSession();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchQuery = formData.get("search") as string;
    if (searchQuery) {
      if (selectedCategory !== "All Categories") {
        router.push(
          `/search?q=${encodeURIComponent(
            searchQuery
          )}&category=${encodeURIComponent(selectedCategory)}`
        );
      } else {
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      }
    }
  };

  const handleSignOut = () => {
    const confirmed = confirm(
      "Are you sure you want to logout of this session?"
    );
    if (confirmed) {
      signOut();
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between px-4 md:px-6 mx-auto max-w-7xl">
        <div className="flex items-center gap-6">
          <div className="flex items-center">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <img
                src="/immdebb-logo.png"
                alt="Immdebb logo"
                className="h-12"
              />
            </Link>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link
              href="/store"
              className="transition-colors hover:text-primary"
            >
              Store
            </Link>
          </nav>
        </div>
        <div className="hidden md:flex flex-1 items-center justify-center px-8">
          <form
            onSubmit={handleSearch}
            className="flex w-full max-w-2xl items-center rounded-full border border-input"
          >
            <div className="flex-1">
              <input
                type="search"
                name="search"
                placeholder="Search for Products"
                className="h-11 w-full rounded-l-full border-none bg-transparent px-5 py-1 text-sm shadow-none transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-0"
              />
            </div>
            <div className="h-6 border-l border-input"></div>
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger className="h-auto w-auto border-none bg-transparent pr-2 text-sm shadow-none focus:ring-0">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="submit"
              size="icon"
              className="h-11 w-14 rounded-r-full bg-red-700 hover:bg-red-800"
            >
              <Search className="h-5 w-5" />
            </Button>
          </form>
        </div>

        <div className="flex items-center gap-4">
          {session?.user ? (
            <div className="hidden items-center gap-4 md:flex">
              <Button asChild variant="ghost" size="icon">
                <Link href="/account/profile">
                  <User className="h-6 w-6" />
                  <span className="text-sm">Account</span>
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="text-sm hover:underline hover:underline-offset-1"
                onClick={handleSignOut}
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-4 md:flex">
              <Button asChild variant="ghost" size="icon">
                <Link href="/auth/login">
                  <User className="h-6 w-6" />
                  <span className="text-sm">Login</span>
                </Link>
              </Button>
            </div>
          )}
          <CartIcon />
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4">
                  <SheetClose asChild>
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                      <img
                        src="/immdebb-logo.png"
                        alt="Immdebb logo"
                        className="h-8"
                      />
                    </Link>
                  </SheetClose>
                  <Separator />
                  <SheetClose asChild>
                    <Link
                      href="/store"
                      className="text-lg font-medium transition-colors hover:text-primary"
                    >
                      Store
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    {session?.user ? (
                      <div className="hidden items-center gap-4 md:flex">
                        <Button asChild variant="ghost" size="icon">
                          <Link href="/account/profile">
                            <User className="h-6 w-6" />
                            <span className="text-sm">Account</span>
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          className="text-sm"
                          onClick={handleSignOut}
                        >
                          Logout
                        </Button>
                      </div>
                    ) : (
                      <Link href="/auth/login">
                        <User className="h-6 w-6" />
                        <span className="text-sm">Login</span>
                      </Link>
                    )}
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      <div className="mt-4 flex w-full md:hidden">
        <form
          onSubmit={handleSearch}
          className="flex w-full items-center rounded-full border border-input"
        >
          <div className="flex-1">
            <input
              type="search"
              name="search"
              placeholder="Search products..."
              className="h-11 w-full rounded-l-full border-none bg-transparent px-5 py-1 text-sm shadow-none transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-0"
            />
          </div>
          <Button
            type="submit"
            size="icon"
            className="h-11 w-12 rounded-r-full"
          >
            <Search className="h-5 w-5" />
          </Button>
        </form>
      </div>
    </header>
  );
}
