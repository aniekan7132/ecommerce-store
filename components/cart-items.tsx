"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function CartItems() {
  const { items, updateQuantity, removeFromCart } = useCart()

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.product.id}>
          <CardContent className="p-4">
            <div className="flex gap-4">
              <Link
                href={`/products/${item.product.id}`}
                className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted"
              >
                <Image
                  src={item.product.image || "/placeholder.svg"}
                  alt={item.product.title}
                  fill
                  className="object-contain p-2"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link href={`/products/${item.product.id}`} className="font-medium hover:underline line-clamp-2">
                    {item.product.title}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1">${item.product.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.product.id)}
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
