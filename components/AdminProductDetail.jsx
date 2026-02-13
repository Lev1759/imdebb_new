"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const AdminProductDetail = ({ product }) => {
  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{product?.name}</CardTitle>
        <CardDescription>Product details and information.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {/* Images Section */}
        <div className="flex flex-wrap gap-4 justify-center">
          {product?.photoUrls.map((url, index) => (
            <img
              key={index}
              src={url}
              alt={`${name} image ${index + 1}`}
              className="w-32 h-32 object-cover rounded-md"
            />
          ))}
        </div>
        <Separator />
        {/* General Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-semibold text-sm text-gray-500">Category</p>
            <p className="font-medium">{product?.category}</p>
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-500">Sub-Category</p>
            <p className="font-medium">{product?.subCategory}</p>
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-500">Status</p>
            <Badge variant={product?.publish ? "default" : "secondary"}>
              {product?.publish ? "Published" : "Draft"}
            </Badge>
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-500">Stock</p>
            <p className="font-medium">{product?.stock}</p>
          </div>
        </div>
        <Separator />
        {/* Pricing Details */}
        {/* <div>
          <h3 className="text-lg font-semibold mb-2">Pricing</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold">N{product?.price.toLocaleString()}</p>
            {product?.salePrice && (
              <span className="text-gray-500">
                N{product?.salePrice.toLocaleString()}
              </span>
            )}
          </div>
        </div> */}
        <Separator />
        {/* Description */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Description</h3>
          <p className="text-sm text-gray-700">{product?.description}</p>
        </div>
      </CardContent>
      <CardFooter className="text-xs text-gray-400">
        Last updated: {new Date(product?.createdAt).toLocaleDateString()}
      </CardFooter>
    </Card>
  );
};

export default AdminProductDetail;
