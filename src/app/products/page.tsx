"use client";

import { useState } from "react";
import ProductList from "../../features/products/components/ProductList";
import {
  useProducts,
  useProductSearch,
} from "../../features/products/hooks/useProducts";
import Button from "../../shared/components/Button";
import { debounce } from "../../shared/utils/helpers";

const ProductsPage = () => {
  const { products, loading, error } = useProducts();
  const {
    products: searchResults,
    loading: searchLoading,
    searchProducts,
  } = useProductSearch();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchMode, setIsSearchMode] = useState(false);

  // Debounced search function
  const debouncedSearch = debounce((query: string) => {
    if (query.trim()) {
      setIsSearchMode(true);
      searchProducts(query);
    } else {
      setIsSearchMode(false);
    }
  }, 500);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    debouncedSearch(value);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setIsSearchMode(false);
  };

  const displayProducts = isSearchMode ? searchResults : products;
  const displayLoading = isSearchMode ? searchLoading : loading;

  if (loading && !isSearchMode) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">
          <p className="text-lg">Error loading products</p>
          <p className="text-sm">{error}</p>
        </div>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Products</h1>
        <p className="text-lg text-gray-600 mb-6">
          Discover our amazing collection of products
        </p>

        {/* Search Bar */}
        <div className="max-w-md">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <svg
                  className="h-5 w-5 text-gray-400 hover:text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Search Status */}
      {isSearchMode && (
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              {searchLoading
                ? "Searching..."
                : `Search results for "${searchQuery}"`}
            </p>
            <Button variant="secondary" size="sm" onClick={clearSearch}>
              Clear Search
            </Button>
          </div>
        </div>
      )}

      {/* Loading State for Search */}
      {displayLoading && isSearchMode && (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {/* Products List */}
      {!displayLoading && <ProductList products={displayProducts} />}
    </div>
  );
};

export default ProductsPage;
