import { User } from "../types/User";

// Mock user data - in a real app, this would come from an API
const mockUser: User = {
  id: "user-1",
  name: "John Doe",
  email: "john.doe@example.com",
  avatar: "/api/placeholder/150/150",
  bio: "Full-stack developer passionate about creating amazing user experiences. Love working with React, Node.js, and modern web technologies.",
  location: "San Francisco, CA",
  website: "https://johndoe.dev",
  joinedAt: "2023-06-15T10:00:00Z",
  isVerified: true,
  preferences: {
    newsletter: true,
    notifications: true,
    publicProfile: true,
  },
};

class ProfileService {
  private static instance: ProfileService;

  public static getInstance(): ProfileService {
    if (!ProfileService.instance) {
      ProfileService.instance = new ProfileService();
    }
    return ProfileService.instance;
  }

  async getUserProfile(): Promise<User> {
    // In a real application, this would make an API call
    // return await apiClient.get<User>('/profile');

    // For this POC, we'll simulate an API call with a delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockUser);
      }, 500);
    });
  }

  async updateUserProfile(updates: Partial<User>): Promise<User> {
    // In a real application, this would make an API call
    // return await apiClient.put<User>('/profile', updates);

    // For this POC, we'll simulate an API call with a delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedUser = { ...mockUser, ...updates };
        resolve(updatedUser);
      }, 800);
    });
  }

  async uploadAvatar(file: File): Promise<string> {
    // In a real application, this would upload the file to a server
    // const formData = new FormData();
    // formData.append('avatar', file);
    // const response = await apiClient.post<{ url: string }>('/profile/avatar', formData);
    // return response.url;

    console.log("Uploading file:", file.name);

    // For this POC, we'll simulate file upload with a delay
    return new Promise((resolve) => {
      setTimeout(() => {
        // In a real app, this would be the uploaded file URL
        resolve("/api/placeholder/150/150");
      }, 1000);
    });
  }

  async deleteAccount(): Promise<void> {
    // In a real application, this would make an API call
    // return await apiClient.delete('/profile');

    // For this POC, we'll simulate an API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  }
}

export const profileService = ProfileService.getInstance();
