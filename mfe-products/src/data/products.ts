// Mock product data
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
}

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
    price: 299.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
    category: "Electronics",
    rating: 4.8,
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    description:
      "Advanced fitness tracker with heart rate monitoring, GPS, and waterproof design.",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
    category: "Wearables",
    rating: 4.6,
    inStock: true,
  },
  {
    id: 3,
    name: "Professional Camera Lens",
    description:
      "85mm f/1.4 prime lens for professional photography with exceptional bokeh.",
    price: 1299.99,
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=300&fit=crop",
    category: "Photography",
    rating: 4.9,
    inStock: false,
  },
  {
    id: 4,
    name: "Gaming Mechanical Keyboard",
    description:
      "RGB backlit mechanical keyboard with tactile switches and customizable macros.",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop",
    category: "Gaming",
    rating: 4.7,
    inStock: true,
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    description:
      "Compact wireless speaker with 360-degree sound and 12-hour battery.",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=300&h=300&fit=crop",
    category: "Audio",
    rating: 4.4,
    inStock: true,
  },
  {
    id: 6,
    name: "4K Webcam",
    description:
      "Ultra HD webcam with auto-focus and built-in noise-canceling microphone.",
    price: 119.99,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=300&h=300&fit=crop",
    category: "Electronics",
    rating: 4.5,
    inStock: true,
  },
];
