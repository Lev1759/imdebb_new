"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

async function getOrder() {
  const res = await fetch(`/api/order`);
  return res.json();
}

export default function OrdersHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const {data: session } = useSession();


  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setIsLoading(true);
        const fetchedOrders = await getOrder();
        setOrders(fetchedOrders);
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const userOrders = orders?.filter(
    (order) => order?.customer?._id === session?.user?._id
  );


  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        <h1 className="font-semibold text-lg md:text-2xl">Order History</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Your Orders</CardTitle>
          <CardDescription>
            View the history of all your purchases.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userOrders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell className="font-medium">
                    #{parseInt(order._id.replace(/\D/g, "").slice(6, 14))}
                  </TableCell>
                  <TableCell>{new Date(order.createdAt).toLocaleDateString() }</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === "Delivered"
                          ? "default"
                          : order.status === "Shipped"
                          ? "secondary"
                          : order.status === "Processing"
                          ? "outline"
                          : "destructive"
                      }
                      className={
                        order.status === "Delivered"
                          ? "bg-green-500/20 text-green-700"
                          : order.status === "Shipped"
                          ? "bg-blue-500/20 text-blue-700"
                          : order.status === "Processing"
                          ? "bg-yellow-500/20 text-yellow-700"
                          : ""
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{order.totalPrice.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
