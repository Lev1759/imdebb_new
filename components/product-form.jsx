"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import { ImageURL } from "./ImageUrl";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import TiptapEditor from "./TiptapEditor";

const categories = [
  "Laptops",
  "Desktops",
  "Mac",
  "Tablet",
  "Mobile Phones",
  "Accessories",
  "Adapters",
  "Printer",
  "Router",
  ,
];

export function ProductForm({ product }) {
  const [isLoading, setIsLoading] = useState(false);
  const [photoUrls, setPhotoUrls] = useState([]);
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [publish, setPublish] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [stock, setStock] = useState(0);

  const router = useRouter();

  // Initialize form state from product prop
  useEffect(() => {
    if (product) {
      setPhotoUrls(product.photoUrls || []);
      setCategory(product.category || "");
      setSubCategory(product.subCategory || "");
      setName(product.name || "");
      setPrice(product.price || 0);
      setDescription(product.description || "");
      setPublish(product.publish || false);
      setFeatured(product.featured || false);
      setStock(product.stock || 0);
    }
  }, [product]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const url = product?.slug ? `/api/product/${product.slug}` : "/api/product";
    const method = product?.slug ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          photoUrls,
          category,
          subCategory,
          name,
          price,
          description,
          publish,
          stock,
          featured,
        }),
      });

      if (!res.ok) {
        throw new Error("Error occurred while creating product");
      }

      const result = await res.json();

      setIsLoading(false);
      toast("Successful", {
        description: product?.slug
          ? "Product updated successfully"
          : "Product created successfully",
      });
      router.push(`/admin/products/${result?.slug}`);
    } catch (error) {
      console.error("Error creating product:", error);
      setIsLoading(false);
      toast.error("Failed to create product. Please try again.");
    }
  };

  const isEditMode = !!product?.slug;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>{isEditMode ? "Edit Product" : "Add Product"}</CardTitle>
            <CardDescription>
              {isEditMode
                ? "Edit the details of the product"
                : "Fill in the details to add a new product"}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid gap-3">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name of product"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="description">Description</Label>
              <TiptapEditor setDescription={setDescription} content={description}/>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="grid gap-3">
                <Label htmlFor="regular-price">Regular Price</Label>
                <Input
                  id="regular-price"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="stock">Stock</Label>
                <Input
                  id="stock"
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="100"
                />
              </div>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                type="text"
                placeholder="e.g. T-shirt, Sticker"
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Product Images</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-lg">
              <UploadCloud className="w-12 h-12 text-muted-foreground" />
              <ImageURL photoUrls={photoUrls} setPhotoUrls={setPhotoUrls} />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Product Status</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid gap-3">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" aria-label="Select category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="featured">Featured Product</Label>
              <Switch
                id="featured"
                checked={featured}
                onCheckedChange={setFeatured}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="published">Publish</Label>
              <Switch
                id="published"
                checked={publish}
                onCheckedChange={setPublish}
              />
            </div>
          </CardContent>
        </Card>
        <div className="mt-6">
          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={isLoading}
            className={`px-6 py-2 rounded-lg text-white ${
              isLoading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isLoading
              ? "Saving..."
              : isEditMode
              ? "Update Product"
              : "Create Product"}
          </Button>
        </div>
      </div>
    </div>
  );
}