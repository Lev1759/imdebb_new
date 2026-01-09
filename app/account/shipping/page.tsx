import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const shippingAddress = {
    name: "Sofia Davis",
    addressLine1: "123 Market Street",
    addressLine2: "Apt 4B",
    city: "Lagos",
    state: "Lagos",
    zipCode: "100001",
    country: "Nigeria"
};


export default function ShippingPage() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center">
            <h1 className="font-semibold text-lg md:text-2xl">Shipping Information</h1>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Shipping Address</CardTitle>
            <CardDescription>
              Update your shipping address. This is where your orders will be delivered.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="first-name">Full Name</Label>
                  <Input id="first-name" defaultValue={shippingAddress.name} />
                </div>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="address-1">Address Line 1</Label>
                <Input id="address-1" defaultValue={shippingAddress.addressLine1} />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="address-2">Address Line 2 (Optional)</Label>
                <Input id="address-2" defaultValue={shippingAddress.addressLine2} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" defaultValue={shippingAddress.city} />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="state">State / Province</Label>
                  <Input id="state" defaultValue={shippingAddress.state}/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="zip">ZIP / Postal Code</Label>
                  <Input id="zip" defaultValue={shippingAddress.zipCode} />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="country">Country</Label>
                   <Input id="country" defaultValue={shippingAddress.country} />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button>Save Address</Button>
          </CardFooter>
        </Card>
     </div>
  )
}
