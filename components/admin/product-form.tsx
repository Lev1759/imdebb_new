'use client';

import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { UploadCloud } from "lucide-react";

interface ProductFormProps {
    product?: Product
}

const categories = [
  'Laptops',
  'Desktops',
  'Mac',
  'Tablet',
  'Phones',
  'Accessories',
  'Adapters',
  'Printer',
  'Routers',
];

export function ProductForm({ product }: ProductFormProps) {
    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Product Details</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="grid gap-3">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" type="text" defaultValue={product?.name} placeholder="e.g. MacBook Pro" />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" defaultValue={product?.description} placeholder="A short description of the product." />
                        </div>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="grid gap-3">
                                <Label htmlFor="regular-price">Regular Price</Label>
                                <Input id="regular-price" type="number" defaultValue={product?.price} placeholder="0.00" />
                            </div>
                             <div className="grid gap-3">
                                <Label htmlFor="sale-price">Sale Price</Label>
                                <Input id="sale-price" type="number" placeholder="0.00" />
                            </div>
                        </div>
                         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="grid gap-3">
                                <Label htmlFor="stock">Stock</Label>
                                <Input id="stock" type="number" placeholder="100" />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="tags">Tags</Label>
                                <Input id="tags" type="text" placeholder="e.g. laptop, apple, pro" />
                            </div>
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
                            <p className="mt-4 text-sm text-muted-foreground">Drop file here or click to upload</p>
                            <p className="mt-1 text-xs text-muted-foreground">Drop files here or click to browse through your machine.</p>
                            <Button variant="outline" className="mt-4">Select Files</Button>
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
                            <Select defaultValue={product?.category}>
                                <SelectTrigger id="category" aria-label="Select category">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map(category => (
                                        <SelectItem key={category} value={category}>{category}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="featured">Featured Product</Label>
                            <Switch id="featured" />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="published">Publish</Label>
                            <Switch id="published" defaultChecked />
                        </div>
                    </CardContent>
                </Card>

                 <div className="mt-6">
                    <Button className="w-full" size="lg">Save Product</Button>
                </div>
            </div>
        </div>
    )
}
