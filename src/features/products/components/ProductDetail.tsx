import Button from "../../../shared/components/Button";
import Card from "../../../shared/components/Card";
import { formatDate, formatPrice } from "../../../shared/utils/helpers";
import { Product } from "../types/Product";

interface ProductDetailProps {
  product: Product;
}

const ProductDetail = ({ product }: ProductDetailProps) => {
  const handleAddToCart = () => {
    // In a real app, this would add the product to cart
    alert(`Added ${product.name} to cart!`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div>
          <Card>
            <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-lg">Product Image</span>
            </div>
          </Card>
        </div>

        {/* Product Info */}
        <div>
          <Card>
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-500 text-xl mr-1">★</span>
                    <span className="text-lg font-semibold">
                      {product.rating}
                    </span>
                    <span className="text-gray-500 ml-2">
                      ({product.reviews} reviews)
                    </span>
                  </div>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {product.category}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-4xl font-bold text-green-600">
                  {formatPrice(product.price)}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="border-t pt-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Availability:</span>
                    <span
                      className={`ml-2 font-medium ${
                        product.inStock ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Added:</span>
                    <span className="ml-2">
                      {formatDate(product.createdAt)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </Button>
                <Button variant="secondary" size="lg" className="w-full">
                  Add to Wishlist
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Additional Details */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Product Reviews">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{product.rating}</span>
              <div className="text-right">
                <div className="flex items-center text-yellow-500">
                  {"★".repeat(Math.floor(product.rating))}
                  {"☆".repeat(5 - Math.floor(product.rating))}
                </div>
                <span className="text-sm text-gray-500">
                  Based on {product.reviews} reviews
                </span>
              </div>
            </div>
            <div className="text-gray-600">
              Customer reviews and ratings would be displayed here in a real
              application.
            </div>
          </div>
        </Card>

        <Card title="Specifications">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Category:</span>
              <span>{product.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Product ID:</span>
              <span>{product.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Price:</span>
              <span className="font-semibold">
                {formatPrice(product.price)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Date Added:</span>
              <span>{formatDate(product.createdAt)}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProductDetail;
