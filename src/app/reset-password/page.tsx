'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Logo } from '@/components/ui/logo';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { EyeIcon, EyeSlashIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

function ResetPasswordContent() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [isValidatingToken, setIsValidatingToken] = useState(true);
    const [tokens, setTokens] = useState<{accessToken: string | null, refreshToken: string | null, tokenType: string | null} | null>(null);
    const [isVerified, setIsVerified] = useState(false);
    
    const router = useRouter();
    const searchParams = useSearchParams();
    
    useEffect(() => {
        // Check if we're coming from the token verification flow
        const verified = searchParams?.get('verified');
        
        if (verified === 'true') {
            setIsVerified(true);
            setIsValidatingToken(false);
            return;
        }

        // Legacy token extraction (for backward compatibility)
        const extractTokensFromFragment = () => {
            if (typeof window === 'undefined') return null;
            
            const hash = window.location.hash;
            
            if (!hash) {
                return null;
            }
            
            // Parse the hash fragment (remove the # and parse as URLSearchParams)
            const params = new URLSearchParams(hash.substring(1));
            const accessToken = params.get('access_token');
            const refreshToken = params.get('refresh_token');
            const tokenType = params.get('type');
            
            
            return { accessToken, refreshToken, tokenType };
        };

        const tokens = extractTokensFromFragment();
        
        // Check if there's an error in the URL fragment
        const hash = window.location.hash;
        const params = new URLSearchParams(hash.substring(1));
        const error = params.get('error');
        const errorCode = params.get('error_code');
        const errorDescription = params.get('error_description');
        
        if (error) {
            // Show error message to user instead of redirecting
            setError(`Password reset link is ${errorCode === 'otp_expired' ? 'expired' : 'invalid'}. Please request a new password reset.`);
            setIsValidatingToken(false);
            return;
        }
        
        // Check if we have the required parameters for password reset
        if (!tokens || !tokens.accessToken || tokens.tokenType !== 'recovery') {
            setError('Invalid password reset link. Please request a new password reset.');
            setIsValidatingToken(false);
            return;
        }

        // Validate the token by trying to get user info
        const validateToken = async () => {
            try {
                const getApiBaseUrl = () => {
                    if (typeof window !== 'undefined') {
                        const host = window.location.hostname;
                        const port = window.location.port;
                        
                        if (port === '3000' || port === '8081') {
                            return `http://${host}:8000/api/v1`;
                        }
                        
                        return `http://${host}:8000/api/v1`;
                    }
                    return 'http://localhost:8000/api/v1';
                };

                const apiBaseUrl = getApiBaseUrl();
                
                // Try to get user info with the token to validate it
                if (!tokens.accessToken) {
                    router.push('/login');
                    return;
                }
                
                const response = await fetch(`${apiBaseUrl}/users/me`, {
                    headers: {
                        'Authorization': `Bearer ${tokens.accessToken}`,
                    },
                });

                
                if (response.ok) {
                    setIsValidatingToken(false);
                    // Store tokens for later use
                    setTokens(tokens);
                } else {
                    const errorText = await response.text();
                    router.push('/login');
                }
            } catch (error) {
                console.error('Token validation error:', error);
                router.push('/login');
            }
        };

        validateToken();
    }, [router, searchParams]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validate passwords match
        if (password !== confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        // Validate password strength
        if (password.length < 8) {
            setError('Password must be at least 8 characters long!');
            return;
        }

        setIsLoading(true);

        try {
            if (isVerified) {
                // Use Supabase client to update password directly (token_hash flow)
                const { createClient } = await import('@supabase/supabase-js');
                const supabase = createClient(
                    process.env.NEXT_PUBLIC_SUPABASE_URL!,
                    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
                );
                
                const { error } = await supabase.auth.updateUser({
                    password: password
                });
                
                if (error) {
                    setError(error.message);
                } else {
                    setIsSuccess(true);
                }
            } else if (tokens?.accessToken) {
                // Legacy flow using backend API (access_token flow)
                const getApiBaseUrl = () => {
                    if (typeof window !== 'undefined') {
                        const host = window.location.hostname;
                        const port = window.location.port;
                        
                        if (port === '3000' || port === '8081') {
                            return `http://${host}:8000/api/v1`;
                        }
                        
                        return `http://${host}:8000/api/v1`;
                    }
                    return 'http://localhost:8000/api/v1';
                };

                const apiBaseUrl = getApiBaseUrl();
                
                const response = await fetch(`${apiBaseUrl}/users/reset-password`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${tokens.accessToken}`,
                    },
                    body: JSON.stringify({ 
                        new_password: password,
                        token: tokens.accessToken
                    }),
                });

                const result = await response.json();

                if (response.ok) {
                    setIsSuccess(true);
                    // Clear the URL fragment to prevent re-use
                    window.history.replaceState({}, document.title, window.location.pathname);
                } else {
                    setError(result.detail || 'Failed to reset password. Please try again.');
                }
            } else {
                setError('No valid session found. Please request a new password reset.');
            }
        } catch (error: any) {
            console.error('Password reset error:', error);
            setError('An error occurred while resetting your password. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    // Show loading state while validating token
    if (isValidatingToken) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8">
                    <div className="text-center">
                        <Logo className="mx-auto h-12 w-auto" />
                        <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                            Validating reset link...
                        </h2>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            Please wait while we verify your password reset link.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 py-8 px-6 shadow-lg rounded-lg">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Show error state if there's an error
    if (error && !isValidatingToken) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8">
                    <div className="text-center">
                        <Logo className="mx-auto h-12 w-auto" />
                        <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                            Link Expired
                        </h2>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            Your password reset link has expired or is invalid.
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 py-8 px-6 shadow-lg rounded-lg">
                        <div className="text-center">
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-4 mb-6">
                                <div className="flex">
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-red-800 dark:text-red-300">
                                            Reset Link Issue
                                        </h3>
                                        <div className="mt-2 text-sm text-red-700 dark:text-red-400">
                                            {error}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-3">
                                <Link href="/forgot-password">
                                    <Button className="w-full">
                                        Request New Reset Link
                                    </Button>
                                </Link>
                                
                                <Link href="/login">
                                    <Button variant="outline" className="w-full">
                                        Back to Login
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8">
                    <div className="text-center">
                        <Logo className="mx-auto h-12 w-auto" />
                        <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                            Password reset successful!
                        </h2>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            Your password has been successfully updated.
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 py-8 px-6 shadow-lg rounded-lg">
                        <div className="text-center">
                            <CheckCircleIcon className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400 mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                All set!
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                                You can now sign in with your new password.
                            </p>
                            
                            <Link href="/login">
                                <Button className="w-full">
                                    Continue to login
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <Logo className="mx-auto h-12 w-auto" />
                    <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                        Reset your password
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Enter your new password below.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 py-8 px-6 shadow-lg rounded-lg">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-4">
                                <div className="flex">
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-red-800 dark:text-red-300">
                                            Error
                                        </h3>
                                        <div className="mt-2 text-sm text-red-700 dark:text-red-400">
                                            {error}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                New password
                            </label>
                            <div className="mt-1 relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none relative block w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-gray-700 rounded-md focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 focus:z-10 sm:text-sm"
                                    placeholder="Enter your new password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    {showPassword ? (
                                        <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                                    ) : (
                                        <EyeIcon className="h-5 w-5 text-gray-400" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Confirm new password
                            </label>
                            <div className="mt-1 relative">
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="appearance-none relative block w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-gray-700 rounded-md focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 focus:z-10 sm:text-sm"
                                    placeholder="Confirm your new password"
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

                        <div>
                            <Button 
                                type="submit" 
                                className="w-full"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Resetting password...' : 'Reset password'}
                            </Button>
                        </div>

                        <div className="text-center">
                            <Link href="/login" className="text-sm font-medium text-emerald-600 hover:text-emerald-500">
                                Back to login
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResetPasswordContent />
        </Suspense>
    );
}

