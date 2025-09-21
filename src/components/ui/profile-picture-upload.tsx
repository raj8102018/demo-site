import React, { useRef, useState } from 'react';
import { CameraIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

interface ProfilePictureUploadProps {
  currentAvatarUrl?: string | null;
  onFileSelect: (file: File) => Promise<string>;
  onRemove?: () => Promise<void>;
  className?: string;
  disabled?: boolean;
}

export function ProfilePictureUpload({
  currentAvatarUrl,
  onFileSelect,
  onRemove,
  className,
  disabled = false
}: ProfilePictureUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (2MB limit)
    if (file.size > 2 * 1024 * 1024) {
      alert('File size must be less than 2MB');
      return;
    }

    try {
      setIsUploading(true);
      
      // Create preview URL
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
      
      // Upload the file
      const avatarUrl = await onFileSelect(file);
      
      // Clean up preview URL
      URL.revokeObjectURL(preview);
      setPreviewUrl(null);
      
    } catch (error) {
      console.error('Avatar upload error:', error);
      alert('Failed to upload avatar. Please try again.');
      setPreviewUrl(null);
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemove = async () => {
    if (!onRemove) return;
    
    try {
      await onRemove();
    } catch (error) {
      console.error('Avatar removal error:', error);
      alert('Failed to remove avatar. Please try again.');
    }
  };

  const displayUrl = previewUrl || currentAvatarUrl;

  return (
    <div className={cn('relative group', className)}>
      <div className="relative w-24 h-24 mx-auto">
        {/* Clickable Avatar Display */}
        <button
          onClick={() => !disabled && fileInputRef.current?.click()}
          disabled={isUploading || disabled}
          className={cn(
            "w-full h-full rounded-full overflow-hidden bg-gray-100 border-2 border-gray-200 flex items-center justify-center transition-colors",
            disabled 
              ? "opacity-50 cursor-not-allowed" 
              : "hover:bg-gray-200 cursor-pointer"
          )}
        >
          {displayUrl ? (
            <img
              src={displayUrl}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <CameraIcon className="w-8 h-8 text-gray-400" />
          )}
        </button>

        {/* Upload Overlay */}
        <div className="absolute inset-0 rounded-full bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
          <CameraIcon className="w-6 h-6 text-white" />
        </div>

        {/* Remove Button */}
        {displayUrl && !disabled && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleRemove();
            }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors z-10"
            disabled={isUploading}
          >
            <XMarkIcon className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        disabled={isUploading}
      />

      {/* Upload Button */}
      {!disabled && (
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="mt-2 w-full px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {isUploading ? 'Uploading...' : displayUrl ? 'Change Photo' : 'Upload Photo'}
        </button>
      )}
    </div>
  );
}