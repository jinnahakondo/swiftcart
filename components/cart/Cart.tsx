"use client";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "../ui/button";
import Link from "next/link";
import CartItem from "./CartItem";
import { CartItemType } from "@/lib/types/cartType";
import Swal from "sweetalert2";
import ClearCart from "./ClearCart";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import ShippingAddress from "./ShippingAddress";
import { Checkbox } from "../ui/checkbox";
import { useState } from "react";

function rowKey(item: CartItemType) {
  return `${item.product}-${item.size ?? ""}-${item.color ?? ""}`;
}

function OrderSummary({ total }: { total: number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2">
          <Input
            type="text"
            placeholder="Coupon code"
            aria-label="Coupon code"
          />
          <Button type="button" variant="outline">
            Apply
          </Button>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="tabular-nums">৳{total}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Shipping</span>
          <span>Free</span>
        </div>
        <Separator />
        <div className="flex items-center justify-between font-semibold">
          <span>Total</span>
          <span className="tabular-nums">৳{total}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button type="button" className="w-full">
          Proceed to Checkout
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function Cart() {
  const cart = useCartStore((state) => state.cart);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const totalPrice = Number(getTotalPrice().toFixed(2));
  const toggleSelectAllItems = useCartStore((state) => state.toggleSelectAllItems);
  const allSelected = cart.length > 0 && cart.every(item => item.isSelected);

  return (
    <>
      {cart.length === 0 ? (
        <div className="py-16 text-center">
          <h1 className="text-2xl font-semibold">Your cart is empty</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Items you add will show up here.
          </p>
          <Button asChild className="mt-6">
            <Link href="/shop">Continue shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Checkbox checked={allSelected} onCheckedChange={toggleSelectAllItems} />
              <h1 className="text-2xl font-semibold">
                Cart ({cart.length} {cart.length === 1 ? "item" : "items"})
              </h1>
            </div>
            <ClearCart />
          </div>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_320px]">
            <ul className="divide-y divide-border overflow-hidden rounded border border-border">
              {cart.map((item) => (
                <CartItem item={item} key={rowKey(item)} />
              ))}
            </ul>
            <div className="space-y-6 lg:sticky lg:top-6">
              <ShippingAddress />
              <OrderSummary total={totalPrice} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
