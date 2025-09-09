export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  website?: string;
  joinedAt: string;
  isVerified: boolean;
  preferences: {
    newsletter: boolean;
    notifications: boolean;
    publicProfile: boolean;
  };
}
