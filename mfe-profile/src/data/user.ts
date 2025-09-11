// Mock user data
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  bio: string;
  location: string;
  company: string;
  website: string;
  joinDate: string;
  preferences: {
    notifications: boolean;
    darkMode: boolean;
    newsletter: boolean;
  };
  stats: {
    orders: number;
    reviews: number;
    wishlist: number;
  };
}

export const mockUser: User = {
  id: 1,
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  avatar:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  bio: "Passionate technology enthusiast and avid shopper. Love discovering new products and sharing experiences with the community.",
  location: "San Francisco, CA",
  company: "Tech Solutions Inc.",
  website: "https://johndoe.dev",
  joinDate: "2022-03-15",
  preferences: {
    notifications: true,
    darkMode: false,
    newsletter: true,
  },
  stats: {
    orders: 24,
    reviews: 18,
    wishlist: 12,
  },
};
