import { Button } from '@/components/ui/Button';
import { ProductFilter } from '@/types';
import { useState } from 'react';

interface ProductFiltersProps {
  categories: string[];
  onFilterChange: (filters: ProductFilter) => void;
  initialFilters?: ProductFilter;
}

export function ProductFilters({ categories, onFilterChange, initialFilters = {} }: ProductFiltersProps) {
  const [filters, setFilters] = useState<ProductFilter>(initialFilters);

  const handleFilterChange = (newFilters: Partial<ProductFilter>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {};
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
      <div className="flex flex-wrap gap-4 items-end">
        {/* Search */}
        <div className="flex-1 min-w-64">
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
            Search Products
          </label>
          <input
            id="search"
            type="text"
            placeholder="Search by name or description..."
            value={filters.search || ''}
            onChange={(e) => handleFilterChange({ search: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Category Filter */}
        <div className="min-w-48">
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            id="category"
            value={filters.category || ''}
            onChange={(e) => handleFilterChange({ category: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div className="flex gap-2">
          <div>
            <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700 mb-1">
              Min Price
            </label>
            <input
              id="minPrice"
              type="number"
              min="0"
              placeholder="$0"
              value={filters.minPrice || ''}
              onChange={(e) => handleFilterChange({ 
                minPrice: e.target.value ? parseFloat(e.target.value) : undefined 
              })}
              className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700 mb-1">
              Max Price
            </label>
            <input
              id="maxPrice"
              type="number"
              min="0"
              placeholder="$999"
              value={filters.maxPrice || ''}
              onChange={(e) => handleFilterChange({ 
                maxPrice: e.target.value ? parseFloat(e.target.value) : undefined 
              })}
              className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* In Stock Filter */}
        <div className="flex items-center">
          <label htmlFor="inStock" className="flex items-center cursor-pointer">
            <input
              id="inStock"
              type="checkbox"
              checked={filters.inStockOnly || false}
              onChange={(e) => handleFilterChange({ inStockOnly: e.target.checked || undefined })}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">In Stock Only</span>
          </label>
        </div>

        {/* Clear Filters */}
        <div>
          <Button variant="outline" onClick={clearFilters} size="md">
            Clear Filters
          </Button>
        </div>
      </div>
    </div>
  );
}