"use client";

import { useEffect, useState } from "react";
import { profileService } from "../services/profileService";
import { User } from "../types/User";

export const useProfile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await profileService.getUserProfile();
        setUser(data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
        setError("Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const updateProfile = async (updates: Partial<User>) => {
    try {
      setError(null);
      const updatedUser = await profileService.updateUserProfile(updates);
      setUser(updatedUser);
      return updatedUser;
    } catch (err) {
      console.error("Failed to update profile:", err);
      setError("Failed to update profile");
      throw err;
    }
  };

  const uploadAvatar = async (file: File) => {
    try {
      setError(null);
      const avatarUrl = await profileService.uploadAvatar(file);
      if (user) {
        const updatedUser = { ...user, avatar: avatarUrl };
        setUser(updatedUser);
      }
      return avatarUrl;
    } catch (err) {
      console.error("Failed to upload avatar:", err);
      setError("Failed to upload avatar");
      throw err;
    }
  };

  const deleteAccount = async () => {
    try {
      setError(null);
      await profileService.deleteAccount();
      setUser(null);
    } catch (err) {
      console.error("Failed to delete account:", err);
      setError("Failed to delete account");
      throw err;
    }
  };

  return {
    user,
    loading,
    error,
    updateProfile,
    uploadAvatar,
    deleteAccount,
    refetch: () => setLoading(true),
  };
};
