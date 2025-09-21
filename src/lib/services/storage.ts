/**
 * Supabase Storage Service
 * Handles file uploads to Supabase Storage buckets
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://gpfkqklnivxctmlqbseb.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwZmtxa2xuaXZ4Y3RtbHFic2ViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5MzgzMDUsImV4cCI6MjA3MTUxNDMwNX0.2f5ptl5Vizke9Dg7SzDIsu3f_p-Q6csA1MHOE97eLnM';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export class StorageService {
  /**
   * Upload a profile picture to the avatars bucket
   */
  static async uploadAvatar(userId: string, file: File): Promise<string> {
    try {
      // Debug: Check authentication status
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      console.log('🔍 Debug - Auth status:', { user: user?.id, authError });
      console.log('🔍 Debug - User ID from parameter:', userId);
      console.log('🔍 Debug - User IDs match:', user?.id === userId);
      
      // Use the Supabase auth user ID instead of the parameter
      const actualUserId = user?.id || userId;
      console.log('🔍 Debug - Using user ID:', actualUserId);
      
      // Create a unique file path: userId/avatar.png
      const filePath = `${actualUserId}/avatar.png`;
      console.log('🔍 Debug - File path:', filePath);
      
      // Try direct Supabase upload first
      const { data, error } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, {
          upsert: true, // Overwrite existing file
          contentType: file.type
        });

      if (error) {
        console.error('Direct upload error:', error);
        console.error('Error details:', { message: error.message });
        
        // If RLS policy fails, try backend endpoint
        if (error.message.includes('row-level security policy')) {
          console.log('🔄 RLS policy failed, trying backend endpoint...');
          return await this.uploadViaBackend(file);
        }
        
        // If bucket doesn't exist, provide helpful error message
        if (error.message.includes('Bucket not found')) {
          throw new Error('Storage bucket not found. Please create the "avatars" bucket in your Supabase Storage dashboard.');
        }
        
        throw new Error(`Upload failed: ${error.message}`);
      }

      // Get the public URL
      const { data: urlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      if (!urlData.publicUrl) {
        throw new Error('Failed to get public URL');
      }

      return urlData.publicUrl;
    } catch (error) {
      console.error('Avatar upload error:', error);
      throw error;
    }
  }

  static async uploadViaBackend(file: File): Promise<string> {
    try {
      console.log('🔄 Uploading via backend endpoint...');
      
      const formData = new FormData();
      formData.append('file', file);

      const token = localStorage.getItem('access_token');
      console.log('🔍 Token available:', !!token);

      const response = await fetch('http://localhost:8000/api/v1/upload/upload-avatar', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      console.log('🔍 Backend response status:', response.status);
      console.log('🔍 Backend response ok:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('🔍 Backend error response:', errorText);
        throw new Error(`Backend upload failed: ${errorText}`);
      }

      const result = await response.json();
      console.log('🔍 Backend upload result:', result);
      return result.url;
    } catch (error) {
      console.error('Backend upload error:', error);
      throw error;
    }
  }

  /**
   * Delete a profile picture from the avatars bucket
   */
  static async deleteAvatar(userId: string): Promise<void> {
    try {
      const filePath = `${userId}/avatar.png`;
      
      const { error } = await supabase.storage
        .from('avatars')
        .remove([filePath]);

      if (error) {
        console.error('Delete error:', error);
        throw new Error(`Delete failed: ${error.message}`);
      }
    } catch (error) {
      console.error('Avatar delete error:', error);
      throw error;
    }
  }

  /**
   * Get the public URL for a user's avatar
   */
  static getAvatarUrl(userId: string): string {
    const filePath = `${userId}/avatar.png`;
    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);
    
    return data.publicUrl;
  }

  /**
   * Check if a file exists in storage
   */
  static async fileExists(bucket: string, path: string): Promise<boolean> {
    try {
      const { data, error } = await supabase.storage
        .from(bucket)
        .list(path.split('/')[0], {
          search: path.split('/')[1]
        });

      if (error) {
        return false;
      }

      return data && data.length > 0;
    } catch (error) {
      return false;
    }
  }
}



