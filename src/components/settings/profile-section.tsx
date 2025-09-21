'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ProfilePictureUpload } from '@/components/ui/profile-picture-upload';
import { PencilIcon } from '@heroicons/react/24/outline';
import { StorageService } from '@/lib/services/storage';
import { useAuth } from '@/lib/contexts/auth-context';

export function ProfileSection() {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: user?.full_name || '',
    username: user?.username || '',
    bio: user?.bio || '',
    avatarUrl: user?.avatar_url || ''
  });

  // Sync profileData with user data when user changes
  useEffect(() => {
    if (user) {
      setProfileData({
        fullName: user.full_name || '',
        username: user.username || '',
        bio: user.bio || '',
        avatarUrl: user.avatar_url || ''
      });
    }
  }, [user]);

  const handleSave = async () => {
    try {
      const result = await updateUser({
        full_name: profileData.fullName,
        username: profileData.username,
        bio: profileData.bio,
        avatar_url: profileData.avatarUrl
      });

      if (result.success) {
        setIsEditing(false);
      } else {
        alert(result.error || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      alert('Failed to update profile');
    }
  };

  const handleCancel = () => {
    // Reset to original values
    setProfileData({
      fullName: user?.full_name || '',
      username: user?.username || '',
      bio: user?.bio || '',
      avatarUrl: user?.avatar_url || ''
    });
    setIsEditing(false);
  };

  const handleAvatarUpload = async (file: File): Promise<string> => {
    if (!user?.id) throw new Error('User not authenticated');
    
    const avatarUrl = await StorageService.uploadAvatar(user.id, file);
    setProfileData(prev => ({ ...prev, avatarUrl }));
    return avatarUrl;
  };

  const handleAvatarRemove = async () => {
    if (!user?.id) return;
    
    try {
      await StorageService.deleteAvatar(user.id);
      setProfileData(prev => ({ ...prev, avatarUrl: '' }));
    } catch (error) {
      console.error('Avatar removal error:', error);
    }
  };

  return (
    <div className="p-4 lg:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white">
            Profile Information
          </h2>
          <p className="text-sm lg:text-base text-gray-600 dark:text-gray-400 mt-1">
            Manage your public profile and personal information
          </p>
        </div>
        {!isEditing ? (
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            className="flex items-center space-x-2 min-h-[44px] px-4"
          >
            <PencilIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Edit Profile</span>
            <span className="sm:hidden">Edit</span>
          </Button>
        ) : (
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <Button
              onClick={handleCancel}
              className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 min-h-[44px] px-4"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="accent-bg hover:opacity-90 text-white min-h-[44px] px-4"
            >
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Profile Picture */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Profile Picture
        </label>
        <ProfilePictureUpload
          currentAvatarUrl={profileData.avatarUrl}
          onFileSelect={handleAvatarUpload}
          onRemove={handleAvatarRemove}
          disabled={!isEditing}
        />
      </div>

      {/* Profile Form */}
      <div className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Full Name
          </label>
          {isEditing ? (
            <input
              type="text"
              value={profileData.fullName}
              onChange={(e) => setProfileData(prev => ({ ...prev, fullName: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          ) : (
            <p className="text-gray-900 dark:text-white">{profileData.fullName}</p>
          )}
        </div>


        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Username
          </label>
          {isEditing ? (
            <input
              type="text"
              value={profileData.username}
              onChange={(e) => setProfileData(prev => ({ ...prev, username: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="username"
            />
          ) : (
            <p className="text-gray-900 dark:text-white">@{profileData.username}</p>
          )}
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            3-30 characters, letters, numbers, underscores, and hyphens only
          </p>
        </div>

        {/* Bio */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Bio
          </label>
          {isEditing ? (
            <textarea
              value={profileData.bio}
              onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
              placeholder="Tell us about yourself..."
            />
          ) : (
            <p className="text-gray-900 dark:text-white">{profileData.bio}</p>
          )}
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            {profileData.bio.length}/500 characters
          </p>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
          Privacy Information
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          Your profile information is used to personalize your Kriyzen experience. 
          We never share your personal data with third parties without your explicit consent.
        </p>
      </div>
    </div>
  );
}