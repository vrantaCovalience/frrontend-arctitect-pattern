// Mock data for demonstration - in real app, this would be API calls
import { Product, ProductFilter } from "@/types";

// Mock product data
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
    price: 199.99,
    image: "/product.jpg",
    category: "Electronics",
    inStock: true,
    rating: 4.5,
    reviews: 128,
  },
  {
    id: "2",
    name: "Organic Cotton T-Shirt",
    description:
      "Comfortable and sustainable organic cotton t-shirt available in multiple colors.",
    price: 29.99,
    image: "/product.jpg",
    category: "Clothing",
    inStock: true,
    rating: 4.2,
    reviews: 45,
  },
  {
    id: "3",
    name: "Smart Fitness Tracker",
    description:
      "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring.",
    price: 149.99,
    image: "/product.jpg",
    category: "Electronics",
    inStock: false,
    rating: 4.7,
    reviews: 89,
  },
  {
    id: "4",
    name: "Leather Laptop Bag",
    description:
      "Premium leather laptop bag with multiple compartments for professional use.",
    price: 89.99,
    image: "/product.jpg",
    category: "Accessories",
    inStock: true,
    rating: 4.3,
    reviews: 67,
  },
  {
    id: "5",
    name: "Gaming Mechanical Keyboard",
    description:
      "RGB backlit mechanical keyboard with custom switches for gaming enthusiasts.",
    price: 129.99,
    image: "/product.jpg",
    category: "Electronics",
    inStock: true,
    rating: 4.6,
    reviews: 203,
  },
  {
    id: "6",
    name: "Yoga Mat Pro",
    description:
      "Premium non-slip yoga mat with extra thickness for comfort during practice.",
    price: 39.99,
    image: "/product.jpg",
    category: "Sports",
    inStock: true,
    rating: 4.4,
    reviews: 156,
  },
];

export async function getProducts(filters?: ProductFilter): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  let filteredProducts = [...mockProducts];

  if (filters) {
    if (filters.category) {
      filteredProducts = filteredProducts.filter(
        (p) => p.category === filters.category
      );
    }
    if (filters.minPrice !== undefined) {
      filteredProducts = filteredProducts.filter(
        (p) => p.price >= filters.minPrice!
      );
    }
    if (filters.maxPrice !== undefined) {
      filteredProducts = filteredProducts.filter(
        (p) => p.price <= filters.maxPrice!
      );
    }
    if (filters.inStockOnly) {
      filteredProducts = filteredProducts.filter((p) => p.inStock);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }
  }

  return filteredProducts;
}

export async function getProduct(id: string): Promise<Product | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const product = mockProducts.find((p) => p.id === id);
  return product || null;
}

export async function getCategories(): Promise<string[]> {
  // Extract unique categories from products
  const categories = [...new Set(mockProducts.map((p) => p.category))];
  return categories;
}
