import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function UserOrdersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Orders</CardTitle>
        <CardDescription>View your order history</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">No orders yet.</p>
      </CardContent>
    </Card>
  );
}
