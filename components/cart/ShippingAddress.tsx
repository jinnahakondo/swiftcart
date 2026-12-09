import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

type Address = {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  district: string;
  postalCode: string;
};

const savedAddress: Address | null = {
  fullName: "Jinnah Akondo",
  phone: "01711-000000",
  street: "House 12, Road 4, Dhanmondi",
  city: "Dhaka",
  district: "Dhaka",
  postalCode: "1209",
};

export default function ShippingAddress() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>Shipping Address</CardTitle>
          {savedAddress && (
            <Button type="button" variant="ghost" size="sm">
              Edit
            </Button>
          )}
        </div>
      </CardHeader>
      {savedAddress ? (
        <CardContent className="space-y-1 text-sm">
          <p className="font-medium">{savedAddress.fullName}</p>
          <p className="text-muted-foreground">{savedAddress.phone}</p>
          <p>
            {savedAddress.street}, {savedAddress.city} {savedAddress.postalCode}
          </p>
          <p>{savedAddress.district}</p>
        </CardContent>
      ) : (
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No shipping address added yet.
          </p>
          <Button type="button" variant="outline" className="mt-3 w-full">
            <Plus /> Add shipping address
          </Button>
        </CardContent>
      )}
    </Card>
  );
}
