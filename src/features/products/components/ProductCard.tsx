import Link from "next/link";
import Card from "../../../shared/components/Card";
import { formatPrice } from "../../../shared/utils/helpers";
import { Product } from "../types/Product";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link href={`/products/${product.id}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="aspect-w-16 aspect-h-9 mb-4">
          <div className="w-full h-48 bg-gray-200 rounded-md flex items-center justify-center">
            <span className="text-gray-500 text-sm">Product Image</span>
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
            {product.name}
          </h3>

          <p className="text-gray-600 text-sm mb-3 line-clamp-3">
            {product.description}
          </p>

          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold text-green-600">
              {formatPrice(product.price)}
            </span>
            <span
              className={`text-sm px-2 py-1 rounded ${
                product.inStock
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center">
              <span className="text-yellow-500 mr-1">★</span>
              <span>{product.rating}</span>
              <span className="ml-1">({product.reviews} reviews)</span>
            </div>
            <span className="bg-gray-100 px-2 py-1 rounded text-xs">
              {product.category}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default ProductCard;
