import { Product } from "../types/Product";

// Mock data - in a real app, this would come from an API
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and premium sound quality.",
    price: 199.99,
    category: "Electronics",
    image: "/api/placeholder/300/200",
    inStock: true,
    rating: 4.5,
    reviews: 128,
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    name: "Smart Watch",
    description:
      "Feature-rich smartwatch with fitness tracking, heart rate monitoring, and GPS.",
    price: 299.99,
    category: "Electronics",
    image: "/api/placeholder/300/200",
    inStock: true,
    rating: 4.3,
    reviews: 94,
    createdAt: "2024-02-01T10:00:00Z",
  },
  {
    id: "3",
    name: "Laptop Backpack",
    description:
      "Durable laptop backpack with multiple compartments and water-resistant material.",
    price: 89.99,
    category: "Accessories",
    image: "/api/placeholder/300/200",
    inStock: true,
    rating: 4.7,
    reviews: 76,
    createdAt: "2024-01-20T10:00:00Z",
  },
  {
    id: "4",
    name: "Coffee Maker",
    description:
      "Automatic coffee maker with programmable settings and built-in grinder.",
    price: 159.99,
    category: "Home & Kitchen",
    image: "/api/placeholder/300/200",
    inStock: false,
    rating: 4.2,
    reviews: 203,
    createdAt: "2024-01-10T10:00:00Z",
  },
  {
    id: "5",
    name: "Yoga Mat",
    description:
      "Premium yoga mat with excellent grip and cushioning for comfortable practice.",
    price: 49.99,
    category: "Sports & Fitness",
    image: "/api/placeholder/300/200",
    inStock: true,
    rating: 4.6,
    reviews: 156,
    createdAt: "2024-02-05T10:00:00Z",
  },
  {
    id: "6",
    name: "Bluetooth Speaker",
    description:
      "Portable Bluetooth speaker with 360-degree sound and waterproof design.",
    price: 79.99,
    category: "Electronics",
    image: "/api/placeholder/300/200",
    inStock: true,
    rating: 4.4,
    reviews: 89,
    createdAt: "2024-01-25T10:00:00Z",
  },
];

class ProductService {
  private static instance: ProductService;

  public static getInstance(): ProductService {
    if (!ProductService.instance) {
      ProductService.instance = new ProductService();
    }
    return ProductService.instance;
  }

  async getAllProducts(): Promise<Product[]> {
    // In a real application, this would make an API call
    // return await apiClient.get<Product[]>('/products');

    // For this POC, we'll simulate an API call with a delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts);
      }, 500);
    });
  }

  async getProductById(id: string): Promise<Product | null> {
    // In a real application, this would make an API call
    // return await apiClient.get<Product>(`/products/${id}`);

    // For this POC, we'll find the product in our mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = mockProducts.find((p) => p.id === id) || null;
        resolve(product);
      }, 300);
    });
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filteredProducts = mockProducts.filter(
          (p) => p.category.toLowerCase() === category.toLowerCase()
        );
        resolve(filteredProducts);
      }, 400);
    });
  }

  async searchProducts(query: string): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filteredProducts = mockProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase())
        );
        resolve(filteredProducts);
      }, 400);
    });
  }
}

export const productService = ProductService.getInstance();
