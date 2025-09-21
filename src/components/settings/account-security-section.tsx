'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { authApi } from '@/lib/api/auth';
import { 
  ShieldCheckIcon, 
  ExclamationTriangleIcon,
  TrashIcon, 
  EyeIcon,
  EyeSlashIcon,
  CircleStackIcon,
  QrCodeIcon,
  DocumentDuplicateIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

export function AccountSecuritySection() {
  const router = useRouter();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userEmail, setUserEmail] = useState<string>('');
  const [isLoadingEmail, setIsLoadingEmail] = useState(true);
  const [twoFactorStatus, setTwoFactorStatus] = useState<{enabled: boolean; has_backup_codes: boolean} | null>(null);
  const [isLoading2FA, setIsLoading2FA] = useState(true);
  const [isSettingUp2FA, setIsSettingUp2FA] = useState(false);
  const [isVerifying2FA, setIsVerifying2FA] = useState(false);
  const [isDisabling2FA, setIsDisabling2FA] = useState(false);
  const [twoFactorSetup, setTwoFactorSetup] = useState<{
    qr_code: string;
    secret: string;
    backup_codes: string[];
  } | null>(null);
  const [verificationToken, setVerificationToken] = useState('');
  const [disablePassword, setDisablePassword] = useState('');
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Fetch user email and 2FA status on component mount
  useEffect(() => {
    fetchUserData();
  }, []);

  const handlePasswordChange = async () => {
    // Validate passwords match
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }

    // Validate password strength
    if (passwordData.newPassword.length < 8) {
      alert('Password must be at least 8 characters long!');
      return;
    }

    try {
      const response = await authApi.changePassword(
        passwordData.currentPassword,
        passwordData.newPassword
      );

      if (response.success) {
        alert('Password updated successfully!');
        // Clear the form
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        alert(`Error: ${response.message || 'Failed to update password'}`);
      }
    } catch (error: any) {
      console.error('Password change error:', error);
      alert(`Error: ${error.message || 'An error occurred while updating your password. Please try again.'}`);
    }
  };

  const handleDeleteAccount = () => {
    // Handle account deletion
    // TODO: Implement account deletion functionality
    setShowDeleteModal(false);
  };

  const handleToggle2FA = async () => {
    if (twoFactorStatus?.enabled) {
      // Disable 2FA
      if (!disablePassword) {
        setError('Please enter your current password to disable 2FA');
        return;
      }
      
      try {
        setIsDisabling2FA(true);
        setError(null);
        
        const response = await authApi.disableTwoFactor(disablePassword);
        if (response.success && response.data?.enabled === false) {
          setSuccess('Two-Factor Authentication disabled successfully!');
          setDisablePassword('');
          await fetchUserData();
        } else {
          setError(response.message || 'Failed to disable 2FA');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to disable 2FA');
      } finally {
        setIsDisabling2FA(false);
      }
    } else {
      // Enable 2FA - start setup
      try {
        setIsSettingUp2FA(true);
        setError(null);
        
        const response = await authApi.setupTwoFactor();
        if (response.success && response.data) {
          setTwoFactorSetup(response.data);
          setIsVerifying2FA(true);
        } else {
          setError(response.message || 'Failed to setup 2FA');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to setup 2FA');
      } finally {
        setIsSettingUp2FA(false);
      }
    }
  };

  const handleVerify2FA = async () => {
    if (!verificationToken || verificationToken.length !== 6) {
      setError('Please enter a valid 6-digit code');
      return;
    }

    try {
      setIsLoading2FA(true);
      setError(null);
      
      const response = await authApi.verifyTwoFactor(verificationToken);
      if (response.success && response.data?.enabled) {
        setSuccess('Two-Factor Authentication enabled successfully!');
        setIsVerifying2FA(false);
        setTwoFactorSetup(null);
        setVerificationToken('');
        await fetchUserData();
      } else {
        setError(response.message || 'Invalid verification code');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to verify 2FA');
    } finally {
      setIsLoading2FA(false);
    }
  };

  const copySecret = async () => {
    if (twoFactorSetup?.secret) {
      await navigator.clipboard.writeText(twoFactorSetup.secret);
      setCopiedSecret(true);
      setTimeout(() => setCopiedSecret(false), 2000);
    }
  };

  const copyBackupCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
  };

  const cancel2FASetup = () => {
    setIsVerifying2FA(false);
    setTwoFactorSetup(null);
    setVerificationToken('');
    setError(null);
  };

  const fetchUserData = async () => {
    try {
      // Fetch user email
      const emailResponse = await authApi.getUserEmail();
      if (emailResponse.success && emailResponse.data) {
        setUserEmail(emailResponse.data.email);
      }

      // Fetch 2FA status
      const twoFactorResponse = await authApi.getTwoFactorStatus();
      if (twoFactorResponse.success && twoFactorResponse.data) {
        setTwoFactorStatus(twoFactorResponse.data);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setIsLoadingEmail(false);
      setIsLoading2FA(false);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Account & Security
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Manage your account security and login credentials
        </p>
      </div>

      {/* Error and Success Messages */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <div className="flex items-center space-x-2">
            <ExclamationTriangleIcon className="h-5 w-5 text-red-600 dark:text-red-400" />
            <p className="text-sm text-red-800 dark:text-red-300">{error}</p>
          </div>
        </div>
      )}

      {success && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
          <div className="flex items-center space-x-2">
            <ShieldCheckIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
            <p className="text-sm text-green-800 dark:text-green-300">{success}</p>
          </div>
        </div>
      )}

      <div className="space-y-8">
        {/* Email Address */}
        <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Email Address
          </h3>
          <div>
            {isLoadingEmail ? (
              <p className="text-gray-500 dark:text-gray-400">Loading email...</p>
            ) : (
              <p className="text-gray-900 dark:text-white">{userEmail || 'Email not available'}</p>
            )}
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              This is your login email address
            </p>
          </div>
        </div>

        {/* Change Password */}
        <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Change Password
          </h3>
          <form onSubmit={(e) => { e.preventDefault(); handlePasswordChange(); }} className="space-y-4">
            {/* Current Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showCurrentPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showNewPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showConfirmPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                variant="primary"
              >
                Update Password
              </Button>
            </div>
          </form>
        </div>

        {/* Two-Factor Authentication */}
        <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Two-Factor Authentication
          </h3>
          
          {/* 2FA Status and Toggle */}
          {!isVerifying2FA && (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {isLoading2FA ? (
                  <>
                    <div className="h-6 w-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                    <div>
                      <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-1" />
                      <div className="h-3 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                    </div>
                  </>
                ) : twoFactorStatus?.enabled ? (
                  <>
                    <ShieldCheckIcon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <p className="text-gray-900 dark:text-white">2FA is enabled</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Your account is protected with two-factor authentication
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <CircleStackIcon className="h-6 w-6 text-gray-400" />
                    <div>
                      <p className="text-gray-900 dark:text-white">2FA is disabled</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                  </>
                )}
              </div>
              <Button 
                variant={twoFactorStatus?.enabled ? "destructive" : "primary"}
                onClick={handleToggle2FA}
                disabled={isLoading2FA || isSettingUp2FA || isDisabling2FA}
              >
                {isLoading2FA ? 'Loading...' : 
                 isSettingUp2FA ? 'Setting up...' :
                 isDisabling2FA ? 'Disabling...' :
                 twoFactorStatus?.enabled ? 'Disable 2FA' : 'Enable 2FA'}
              </Button>
            </div>
          )}

          {/* Disable 2FA Password Input */}
          {twoFactorStatus?.enabled && !isVerifying2FA && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Current Password (required to disable 2FA)
              </label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={disablePassword}
                  onChange={(e) => setDisablePassword(e.target.value)}
                  placeholder="Enter your current password"
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* 2FA Setup Process */}
          {isVerifying2FA && twoFactorSetup && (
            <div className="space-y-6 mt-4">
              {/* QR Code */}
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-white p-4 rounded-lg border">
                  <img src={twoFactorSetup.qr_code} alt="2FA QR Code" className="w-48 h-48" />
                </div>
                
                {/* Manual Secret Entry */}
                <div className="w-full max-w-md">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Manual Entry Secret
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={twoFactorSetup.secret}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white font-mono text-sm"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={copySecret}
                      className="px-3"
                    >
                      {copiedSecret ? <CheckCircleIcon className="h-4 w-4" /> : <DocumentDuplicateIcon className="h-4 w-4" />}
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Use this secret if you can't scan the QR code
                  </p>
                </div>
              </div>

              {/* Verification Code Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Verification Code
                </label>
                <div className="flex gap-2">
                  <input
                    value={verificationToken}
                    onChange={(e) => setVerificationToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-center font-mono text-lg tracking-widest focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    maxLength={6}
                  />
                  <Button 
                    onClick={handleVerify2FA}
                    disabled={isLoading2FA || verificationToken.length !== 6}
                    className="px-6"
                  >
                    {isLoading2FA ? 'Verifying...' : 'Verify'}
                  </Button>
                </div>
                <p className="text-sm text-gray-500">
                  Enter the 6-digit code from your authenticator app
                </p>
              </div>

              {/* Backup Codes */}
              {twoFactorSetup.backup_codes.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900 dark:text-white">Backup Codes</h4>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowBackupCodes(!showBackupCodes)}
                    >
                      {showBackupCodes ? 'Hide' : 'Show'} Codes
                    </Button>
                  </div>
                  
                  {showBackupCodes && (
                    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        Save these backup codes in a safe place. You can use them to access your account if you lose your authenticator device.
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {twoFactorSetup.backup_codes.map((code, index) => (
                          <div key={index} className="flex items-center justify-between bg-white dark:bg-gray-700 p-2 rounded border">
                            <span className="font-mono text-sm">{code}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyBackupCode(code)}
                              className="h-6 w-6 p-0"
                            >
                              <DocumentDuplicateIcon className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Cancel Button */}
              <div className="flex justify-end">
                <Button variant="outline" onClick={cancel2FASetup}>
                  Cancel Setup
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Account Deletion */}
        <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Danger Zone
          </h3>
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-red-800 dark:text-red-300">
                  Delete Account
                </h4>
                <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </p>
                <Button
                  onClick={() => setShowDeleteModal(true)}
                  className="mt-3 bg-red-600 hover:bg-red-700 text-white"
                >
                  <TrashIcon className="h-4 w-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600 dark:text-red-400" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Delete Account
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to delete your account? This will permanently remove all your data, 
              including tasks, habits, goals, and insights. This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <Button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button
                onClick={handleDeleteAccount}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              >
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
