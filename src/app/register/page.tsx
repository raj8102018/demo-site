'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/ui/logo';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/contexts/auth-context';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

// A generic SVG for the Google icon as lucide-react doesn't have it
const GoogleIcon = () => (
    <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L19.5403 3.61C17.4803 1.69 14.9303 0.75 12.0003 0.75C7.0953 0.75 2.9253 3.76 1.2503 8.25L4.7003 10.74C5.4603 7.32 8.4303 4.75 12.0003 4.75Z" fill="#EA4335"></path>
        <path d="M23.25 12C23.25 11.22 23.18 10.45 23.06 9.68L12 9.68V14.25H18.42C18.13 15.82 17.26 17.15 15.95 18.02L19.4 20.51C21.71 18.44 23.25 15.46 23.25 12Z" fill="#4285F4"></path>
        <path d="M5.46 13.26C5.21 12.58 5.08 11.83 5.08 11C5.08 10.17 5.21 9.42 5.46 8.74L1.96 6.25C1.13 7.89 0.75 9.85 0.75 12C0.75 14.15 1.13 16.11 1.96 17.75L5.46 15.26V13.26Z" fill="#FBBC05"></path>
        <path d="M12 23.25C14.93 23.25 17.48 22.31 19.54 20.51L16.6 18.02C15.35 18.89 13.77 19.5 12 19.5C8.43 19.5 5.46 16.93 4.7 13.51L1.2 16C2.92 20.44 7.09 23.25 12 23.25Z" fill="#34A853"></path>
    </svg>
);

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        full_name: '',
        username: '',
        bio: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    
    const { register, user, isLoading: authLoading } = useAuth();
    const router = useRouter();

    // Redirect if already authenticated
    useEffect(() => {
        if (user && !authLoading) {
            router.push('/dashboard');
        }
    }, [user, authLoading, router]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        if (!formData.full_name.trim()) {
            setError('Full name is required');
            return false;
        }
        if (!formData.username.trim()) {
            setError('Username is required');
            return false;
        }
        if (formData.username.length < 3 || formData.username.length > 30) {
            setError('Username must be between 3 and 30 characters');
            return false;
        }
        if (!/^[a-zA-Z0-9_-]+$/.test(formData.username)) {
            setError('Username can only contain letters, numbers, underscores, and hyphens');
            return false;
        }
        if (formData.bio && formData.bio.length > 500) {
            setError('Bio must be 500 characters or less');
            return false;
        }
        if (!formData.email.trim()) {
            setError('Email is required');
            return false;
        }
        if (!formData.password) {
            setError('Password is required');
            return false;
        }
        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters long');
            return false;
        }
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            setError('Password must contain at least one uppercase letter, one lowercase letter, and one number');
            return false;
        }
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return false;
        }
        if (!agreedToTerms) {
            setError('You must agree to the Terms of Service and Privacy Policy');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        try {
            const result = await register({
                email: formData.email,
                password: formData.password,
                full_name: formData.full_name,
                username: formData.username,
                bio: formData.bio || undefined
            });

            if (result.success) {
                router.push('/dashboard');
            } else {
                setError(result.error || 'Registration failed');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    // Show loading state while checking authentication
    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col justify-center bg-gray-50 dark:bg-gray-950 py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center items-center space-x-3">
                    <Logo width={36} height={36} textClassName="font-bold text-3xl text-gray-900 dark:text-gray-100" clickable={false} />
                </div>
                <h2 className="mt-6 text-center text-xl font-bold leading-9 tracking-tight text-gray-900 dark:text-gray-100">
                    Start your productivity journey
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                    Join thousands of users who are already achieving their goals with Kaori
                </p>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
                <div className="bg-white dark:bg-gray-900 px-6 py-12 shadow sm:rounded-lg sm:px-12">
                    {error && (
                        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
                            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="full_name" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Full name
                            </label>
                            <div className="mt-2">
                                <input 
                                    id="full_name" 
                                    name="full_name" 
                                    type="text" 
                                    autoComplete="name" 
                                    required 
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6" 
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Username
                            </label>
                            <div className="mt-2">
                                <input 
                                    id="username" 
                                    name="username" 
                                    type="text" 
                                    autoComplete="username" 
                                    required 
                                    value={formData.username}
                                    onChange={handleChange}
                                    className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6" 
                                />
                            </div>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                3-30 characters, letters, numbers, underscores, and hyphens only
                            </p>
                        </div>

                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Bio (optional)
                            </label>
                            <div className="mt-2">
                                <textarea 
                                    id="bio" 
                                    name="bio" 
                                    rows={3}
                                    value={formData.bio}
                                    onChange={handleChange}
                                    className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 resize-none" 
                                    placeholder="Tell us a bit about yourself..."
                                />
                            </div>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                {formData.bio.length}/500 characters
                            </p>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Email address
                            </label>
                            <div className="mt-2">
                                <input 
                                    id="email" 
                                    name="email" 
                                    type="email" 
                                    autoComplete="email" 
                                    required 
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6" 
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Password
                            </label>
                            <div className="mt-2 relative">
                                <input 
                                    id="password" 
                                    name="password" 
                                    type={showPassword ? "text" : "password"} 
                                    autoComplete="new-password" 
                                    required 
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="block w-full rounded-md border-0 py-2.5 px-3 pr-10 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6" 
                                />
                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 flex items-center pr-3"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
                                    ) : (
                                        <EyeIcon className="h-5 w-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
                                    )}
                                </button>
                            </div>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Must be at least 8 characters with uppercase, lowercase, and number
                            </p>
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Confirm password
                            </label>
                            <div className="mt-2 relative">
                                <input 
                                    id="confirmPassword" 
                                    name="confirmPassword" 
                                    type={showConfirmPassword ? "text" : "password"} 
                                    autoComplete="new-password" 
                                    required 
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="block w-full rounded-md border-0 py-2.5 px-3 pr-10 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6" 
                                />
                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 flex items-center pr-3"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    {showConfirmPassword ? (
                                        <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
                                    ) : (
                                        <EyeIcon className="h-5 w-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input 
                                id="terms" 
                                name="terms" 
                                type="checkbox" 
                                required 
                                checked={agreedToTerms}
                                onChange={(e) => setAgreedToTerms(e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-emerald-600 focus:ring-emerald-600" 
                            />
                            <label htmlFor="terms" className="ml-3 block text-sm leading-6 text-gray-900 dark:text-gray-200">
                                I agree to the{' '}
                                <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-500">Terms of Service</a>
                                {' '}and{' '}
                                <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-500">Privacy Policy</a>
                            </label>
                        </div>
                        
                        <div>
                            <Button 
                                type="submit" 
                                className="w-full"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Creating account...' : 'Create account'}
                            </Button>
                        </div>
                    </form>

                    <div className="mt-10">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                            </div>
                            <div className="relative flex justify-center text-sm font-medium leading-6">
                                <span className="bg-white dark:bg-gray-900 px-6 text-gray-900 dark:text-gray-300">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <button 
                                type="button"
                                className="flex w-full items-center justify-center gap-3 rounded-md bg-white dark:bg-gray-800 px-3 py-2.5 text-sm font-semibold text-gray-900 dark:text-gray-200 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 focus-visible:ring-transparent"
                            >
                               <GoogleIcon />
                                <span className="text-sm font-semibold leading-6">Google</span>
                            </button>
                        </div>
                    </div>
                </div>
                <p className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    Already have an account?
                    <Link href="/login" className="font-semibold leading-6 text-emerald-600 hover:text-emerald-500 ml-1"> 
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}