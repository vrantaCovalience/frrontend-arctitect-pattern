import { Order, User } from '@/types';

// Mock user data
const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: 'https://avatar.iran.liara.run/public/21',
  joinedDate: '2023-01-15',
  orders: [
    {
      id: 'order-1',
      productId: '1',
      productName: 'Wireless Bluetooth Headphones',
      quantity: 1,
      totalPrice: 199.99,
      orderDate: '2024-12-15',
      status: 'completed'
    },
    {
      id: 'order-2',
      productId: '2',
      productName: 'Organic Cotton T-Shirt',
      quantity: 2,
      totalPrice: 59.98,
      orderDate: '2024-12-10',
      status: 'completed'
    },
    {
      id: 'order-3',
      productId: '4',
      productName: 'Leather Laptop Bag',
      quantity: 1,
      totalPrice: 89.99,
      orderDate: '2024-12-20',
      status: 'pending'
    }
  ]
};

export async function getCurrentUser(): Promise<User> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 400));
  return mockUser;
}

export async function updateUserProfile(updates: Partial<Pick<User, 'name' | 'email'>>): Promise<User> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 600));
  
  // In real implementation, this would make an API call
  const updatedUser = { ...mockUser, ...updates };
  return updatedUser;
}

export async function getUserOrders(): Promise<Order[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockUser.orders;
}