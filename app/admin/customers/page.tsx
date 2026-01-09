import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const customers = [
  {
    id: 'customer-1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    orders: 5,
    totalSpent: 499.95,
  },
  {
    id: 'customer-2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    orders: 3,
    totalSpent: 289.0,
  },
  {
    id: 'customer-3',
    name: 'Samuel Green',
    email: 'sam.green@example.com',
    orders: 8,
    totalSpent: 1250.75,
  },
  {
    id: 'customer-4',
    name: 'Brenda Blue',
    email: 'brenda.blue@example.com',
    orders: 2,
    totalSpent: 150.0,
  },
];

export default function CustomersPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <h1 className="font-headline text-2xl font-bold">Customers</h1>
      <Card>
        <CardHeader>
          <CardTitle>Customer List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Orders</TableHead>
                <TableHead className="text-right">Total Spent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell className="text-right">{customer.orders}</TableCell>
                  <TableCell className="text-right">
                    N{customer.totalSpent.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
