import { ShoppingCart, Star } from "lucide-react";

import {
  Badge,
  Button,
  Card,
  CardContent,
} from "sharedDesignSystem/components/ui";

import { sampleProducts } from "./mockData";

export default function ProductList() {
  return (
    <div className="px-4 py-4 sm:py-6">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Desktop Filters Sidebar */}

        {/* Main Content */}
        <main className="flex-1">
          <div className="grid gap-4 sm:gap-6 xs:grid-cols-2 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
            {sampleProducts.map((product: any) => (
              <Card
                key={product.id}
                className="group transition-shadow hover:shadow-lg"
              >
                <CardContent className="p-3 sm:p-4">
                  <div className="relative mb-3 sm:mb-4">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="h-40 w-full rounded-md object-cover sm:h-48"
                    />
                    {product.isNew && (
                      <Badge className="absolute top-2 left-2 bg-red-500 text-xs hover:bg-red-600">
                        New
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="line-clamp-2 text-sm leading-tight font-medium">
                      {product.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-blue-600 sm:text-lg">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <>
                          <span className="text-muted-foreground text-xs line-through sm:text-sm">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                          <Badge variant="destructive" className="text-xs">
                            -{product.discount}%
                          </Badge>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-muted-foreground text-xs">
                        {product.rating}
                      </span>
                    </div>

                    <p className="text-muted-foreground text-xs">
                      {product.orders} orders this week
                    </p>

                    <p className="text-muted-foreground text-xs">
                      Seller: {product.seller}
                    </p>

                    <div className="text-muted-foreground text-xs">
                      Delivery:{" "}
                      {product.deliveryDays === 0
                        ? "Today"
                        : product.deliveryDays === 1
                        ? "Tomorrow"
                        : `${product.deliveryDays} days`}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1" size="sm">
                        <ShoppingCart className="mr-1 h-4 w-4 sm:mr-2" />
                        <span className="xs:inline hidden">Add to cart</span>
                        <span className="xs:hidden">Add</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
