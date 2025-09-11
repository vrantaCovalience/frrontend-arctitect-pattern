import React, { lazy, Suspense, useState } from "react";
import { Product } from "../data/products";

// Import shared design system components
import { Button } from "sharedDesignSystem/Button";
const Modal = lazy(() => import("sharedDesignSystem/Modal"));

// Loading fallback
const ComponentLoader = () => (
  <div className="animate-pulse bg-gray-200 rounded h-8 w-24"></div>
);

interface ProductDetailProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    // Simulate adding to cart
    console.log(`Added ${quantity} ${product.name}(s) to cart`);
    alert(`Added ${quantity} ${product.name}(s) to cart!`);
  };

  return (
    <Suspense fallback={<ComponentLoader />}>
      <Modal isOpen={isOpen} onClose={onClose} title={product.name}>
        <div className="flex flex-col md:flex-row gap-6">
          {/* Product Image */}
          <div className="md:w-1/2">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 md:h-96 object-cover rounded-lg"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://via.placeholder.com/400x400?text=Product+Image";
              }}
            />
          </div>

          {/* Product Info */}
          <div className="md:w-1/2">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl font-bold text-blue-600">
                ${product.price}
              </span>
              <div className="flex items-center">
                <span className="text-yellow-400 text-lg">★</span>
                <span className="text-lg text-gray-600 ml-1">
                  {product.rating}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  product.inStock
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
              <span className="ml-2 text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {product.category}
              </span>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {product.inStock && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Quantity
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold px-4">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Suspense fallback={<ComponentLoader />}>
                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  variant="default"
                >
                  {product.inStock
                    ? `Add to Cart - $${(product.price * quantity).toFixed(2)}`
                    : "Out of Stock"}
                </Button>
                <Button onClick={onClose} variant="secondary">
                  Close
                </Button>
              </Suspense>
            </div>

            {/* Additional Product Features */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Features
              </h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Free shipping on orders over $100</li>
                <li>• 30-day return policy</li>
                <li>• 1-year manufacturer warranty</li>
                <li>• Customer support available 24/7</li>
              </ul>
            </div>
          </div>
        </div>
      </Modal>
    </Suspense>
  );
};

export default ProductDetail;
