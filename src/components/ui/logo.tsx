'use client';

import React, { memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useAuth } from '@/lib/contexts/auth-context';
import { useEffect, useState } from 'react';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  showText?: boolean;
  textClassName?: string;
  clickable?: boolean;
}

export const Logo = memo(function Logo({ 
  className = '', 
  width = 56, 
  height = 56, 
  showText = true,
  textClassName = 'font-bold text-3xl text-gray-900 dark:text-white',
  clickable = true
}: LogoProps) {
  const { resolvedTheme } = useTheme();
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/light_logo.png');
  
  // Use the provided width and height directly to avoid pathname dependency
  const finalWidth = width;
  const finalHeight = height;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      setLogoSrc(resolvedTheme === 'dark' ? '/dark_logo.png' : '/light_logo.png');
    }
  }, [resolvedTheme, mounted]);

  if (!mounted) {
    // Return a placeholder during SSR to avoid hydration mismatch
    return (
      <div className={`flex items-center space-x-1 ${className}`}>
        <div className={`w-${finalWidth/4} h-${finalHeight/4} bg-emerald-600 rounded animate-pulse`} />
        {showText && <div className={`h-6 w-20 bg-gray-300 dark:bg-gray-700 rounded animate-pulse`} />}
      </div>
    );
  }

  // Logo always redirects to homepage
  const logoHref = '/';

  const logoContent = (
    <div className={`flex items-center space-x-1 ${className}`}>
      <Image
        src={logoSrc}
        alt="Kriyzen Logo"
        width={finalWidth}
        height={finalHeight}
        className="flex-shrink-0 transition-opacity duration-200"
        priority
      />
      {showText && (
        <span className={`${textClassName} transition-colors duration-200`}>
          Kriyzen
        </span>
      )}
    </div>
  );

  if (!clickable) {
    return logoContent;
  }

  return (
    <Link 
      href={logoHref}
      className="transition-opacity duration-200 hover:opacity-80"
    >
      {logoContent}
    </Link>
  );
});
