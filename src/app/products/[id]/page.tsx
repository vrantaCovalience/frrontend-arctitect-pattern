"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ProductDetail from "../../../features/products/components/ProductDetail";
import { useProduct } from "../../../features/products/hooks/useProducts";
import Button from "../../../shared/components/Button";

const ProductDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const { product, loading, error } = useProduct(productId);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-6">
          <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
          <p className="text-lg">
            {error || "The product you are looking for does not exist."}
          </p>
        </div>
        <div className="space-x-4">
          <Link href="/products">
            <Button>Back to Products</Button>
          </Link>
          <Button variant="secondary" onClick={() => router.back()}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <Link href="/" className="hover:text-gray-700">
              Home
            </Link>
          </li>
          <li className="flex items-center">
            <svg
              className="w-4 h-4 mx-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <Link href="/products" className="hover:text-gray-700">
              Products
            </Link>
          </li>
          <li className="flex items-center">
            <svg
              className="w-4 h-4 mx-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-gray-900">{product.name}</span>
          </li>
        </ol>
      </nav>

      {/* Back Button */}
      <div className="mb-6">
        <Button variant="secondary" onClick={() => router.back()}>
          ← Back
        </Button>
      </div>

      {/* Product Detail */}
      <ProductDetail product={product} />
    </div>
  );
};

export default ProductDetailPage;
