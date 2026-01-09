import { ProductForm } from "@/components/product-form";

export default function NewProductPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
       <div className="flex items-center">
        <h1 className="font-headline text-2xl font-bold">Add New Product</h1>
      </div>
      <ProductForm />
    </div>
  )
}
