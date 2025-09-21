'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/ui/logo';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/contexts/auth-context';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { SparklesIcon, CpuChipIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

// Social login icons
const GoogleIcon = () => (
    <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L19.5403 3.61C17.4803 1.69 14.9303 0.75 12.0003 0.75C7.0953 0.75 2.9253 3.76 1.2503 8.25L4.7003 10.74C5.4603 7.32 8.4303 4.75 12.0003 4.75Z" fill="#EA4335"></path>
        <path d="M23.25 12C23.25 11.22 23.18 10.45 23.06 9.68L12 9.68V14.25H18.42C18.13 15.82 17.26 17.15 15.95 18.02L19.4 20.51C21.71 18.44 23.25 15.46 23.25 12Z" fill="#4285F4"></path>
        <path d="M5.46 13.26C5.21 12.58 5.08 11.83 5.08 11C5.08 10.17 5.21 9.42 5.46 8.74L1.96 6.25C1.13 7.89 0.75 9.85 0.75 12C0.75 14.15 1.13 16.11 1.96 17.75L5.46 15.26V13.26Z" fill="#FBBC05"></path>
        <path d="M12 23.25C14.93 23.25 17.48 22.31 19.54 20.51L16.6 18.02C15.35 18.89 13.77 19.5 12 19.5C8.43 19.5 5.46 16.93 4.7 13.51L1.2 16C2.92 20.44 7.09 23.25 12 23.25Z" fill="#34A853"></path>
    </svg>
);

const GitHubIcon = () => (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
);

const AppleIcon = () => (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
);

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const { login, user, isLoading: authLoading } = useAuth();
    const router = useRouter();

    // Redirect if already authenticated
    useEffect(() => {
        if (user && !authLoading) {
            router.push('/dashboard');
        }
    }, [user, authLoading, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const result = await login({
                email,
                password,
                remember_me: rememberMe
            });

            if (result.success) {
                router.push('/dashboard');
            } else {
                setError(result.error || 'Login failed');
            }
        } catch {
            setError('An unexpected error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    // Show loading state while checking authentication
    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
            {/* Main Card Container */}
            <div className="w-full max-w-6xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex flex-col lg:flex-row min-h-[600px]">
                    
                   {/* Left Column - Promotional Section */}
                   <div className="lg:w-1/2 bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 dark:from-emerald-600 dark:via-emerald-700 dark:to-emerald-800 p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
                        {/* Enhanced Background Pattern */}
                        <div className="absolute inset-0 opacity-15">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -translate-y-20 translate-x-20"></div>
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full translate-y-16 -translate-x-16"></div>
                            <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-white rounded-full -translate-x-10 -translate-y-10"></div>
                            <div className="absolute top-1/4 right-1/4 w-12 h-12 bg-white rounded-full"></div>
                            <div className="absolute bottom-1/4 left-1/4 w-8 h-8 bg-white rounded-full"></div>
                        </div>
                        
                        {/* Logo Watermark */}
                        <div className="absolute inset-0 opacity-5">
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                <Logo 
                                    width={200} 
                                    height={200} 
                                    textClassName="font-bold text-8xl text-white" 
                                    clickable={false}
                                />
                            </div>
                        </div>
                        
                        {/* Logo */}
                        <div className="relative z-10">
                            <Logo 
                                width={56} 
                                height={56} 
                                textClassName="font-bold text-3xl text-white" 
                                clickable={true}
                            />
                            <p className="text-emerald-100 text-sm font-medium mt-2 opacity-90">
                                Your AI Productivity Coach
                            </p>
                        </div>
                        
                        {/* Promotional Content */}
                        <div className="relative z-10 space-y-6">
                           <div className="space-y-4">
                               <p className="text-emerald-100 text-lg font-medium">
                                   You can easily
                               </p>
                               <h1 className="text-white text-2xl lg:text-3xl font-bold leading-tight">
                                   Get access to your AI productivity coach that learns how you work best
                               </h1>
                           </div>
                            
                            {/* Feature Highlights */}
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3 text-emerald-100">
                                    <CpuChipIcon className="h-5 w-5 flex-shrink-0" />
                                    <span className="text-sm">Mood-aware productivity planning</span>
                                </div>
                                <div className="flex items-center space-x-3 text-emerald-100">
                                    <ShieldCheckIcon className="h-5 w-5 flex-shrink-0" />
                                    <span className="text-sm">Privacy-first AI coaching</span>
                                </div>
                                <div className="flex items-center space-x-3 text-emerald-100">
                                    <SparklesIcon className="h-5 w-5 flex-shrink-0" />
                                    <span className="text-sm">Behavioral adaptation & reinforcement learning</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                   {/* Right Column - Login Form */}
                   <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                        {/* Form Header */}
                        <div className="mb-8">
                            <div className="flex items-center space-x-2 mb-4">
                                <span className="text-emerald-600 text-xl">*</span>
                                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                                    Sign in to your account
                                </h2>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 text-lg">
                                Access your AI productivity coach, tasks, habits, and goals anytime, anywhere - and keep everything flowing in one place.
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                            </div>
                        )}

                        {/* Login Form */}
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 dark:text-gray-200 mb-3">
                                    Your email
                                </label>
                                <input 
                                    id="email" 
                                    name="email" 
                                    type="email" 
                                    autoComplete="email" 
                                    required 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    className="block w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 py-4 px-5 text-gray-900 dark:text-white bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out" 
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-900 dark:text-gray-200 mb-3">
                                    Password
                                </label>
                                <div className="relative">
                                    <input 
                                        id="password" 
                                        name="password" 
                                        type={showPassword ? "text" : "password"} 
                                        autoComplete="current-password" 
                                        required 
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        className="block w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 py-4 px-5 pr-14 text-gray-900 dark:text-white bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out" 
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 flex items-center justify-center pr-5 w-12"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeSlashIcon className="h-6 w-6 text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-200" />
                                        ) : (
                                            <EyeIcon className="h-6 w-6 text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-200" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                               <div className="flex items-center">
                                   <div className="relative">
                                       <input
                                           id="remember-me"
                                           name="remember-me"
                                           type="checkbox"
                                           checked={rememberMe}
                                           onChange={(e) => setRememberMe(e.target.checked)}
                                           className="h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-300 dark:border-gray-600 rounded-md transition-all duration-200 relative z-10"
                                       />
                                       {rememberMe && (
                                           <div className="absolute inset-0 flex items-center justify-center animate-in fade-in-0 zoom-in-50 duration-200 pointer-events-none">
                                               <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                               </svg>
                                           </div>
                                       )}
                                   </div>
                                   <label htmlFor="remember-me" className="ml-3 block text-sm text-gray-900 dark:text-gray-200 cursor-pointer">
                                       Remember me
                                   </label>
                               </div>

                                <div className="text-sm">
                                    <Link href="/forgot-password" className="font-semibold text-emerald-600 hover:text-emerald-500 transition-colors duration-200">
                                        Forgot password?
                                    </Link>
                                </div>
                            </div>
                            
                            <div>
                                <Button 
                                    type="submit" 
                                    className="w-full !bg-emerald-600 hover:!bg-emerald-600 dark:!bg-emerald-600 dark:hover:!bg-emerald-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <div className="flex items-center justify-center">
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                                            Signing in...
                                        </div>
                                    ) : (
                                        'Sign in'
                                    )}
                                </Button>
                            </div>
                        </form>

                        {/* Social Login */}
                        <div className="mt-8">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                    <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                                </div>
                                <div className="relative flex justify-center text-sm font-medium">
                                    <span className="bg-white dark:bg-gray-800 px-6 text-gray-500 dark:text-gray-400">or continue with</span>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-3 gap-4">
                                <button 
                                    type="button"
                                    className="flex items-center justify-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-emerald-300 dark:hover:border-emerald-500 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                                >
                                    <GoogleIcon />
                                </button>
                                <button 
                                    type="button"
                                    className="flex items-center justify-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-emerald-300 dark:hover:border-emerald-500 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                                >
                                    <GitHubIcon />
                                </button>
                                <button 
                                    type="button"
                                    className="flex items-center justify-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-emerald-300 dark:hover:border-emerald-500 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                                >
                                    <AppleIcon />
                                </button>
                            </div>
                        </div>

                       {/* Sign Up Link */}
                       <div className="mt-8 text-center">
                           <p className="text-gray-600 dark:text-gray-400">
                               Don't have an account?{' '}
                               <Link href="/register" className="font-semibold text-emerald-600 hover:text-emerald-500">
                                   Create an account
                               </Link>
                           </p>
                           <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                               <Link href="/pricing" className="hover:text-emerald-600 transition-colors duration-200">
                                   View plans
                               </Link>
                           </p>
                       </div>
                    </div>
                </div>
            </div>
        </div>
    );
}