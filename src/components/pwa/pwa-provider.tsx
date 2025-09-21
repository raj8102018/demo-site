'use client';

import { useEffect } from 'react';
import { handleInstallPrompt } from '@/lib/pwa';

export function PWAProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    console.log('PWA: PWAProvider initializing...');
    console.log('PWA: Using next-pwa for automatic service worker management');
    
    // Handle install prompt (service worker is handled by next-pwa)
    const deferredPrompt = handleInstallPrompt();
    
    // Store deferred prompt globally for install button
    if (typeof window !== 'undefined') {
      (window as any).deferredPrompt = deferredPrompt;
      console.log('PWA: Deferred prompt stored globally:', !!deferredPrompt);
    }
  }, []);

  return <>{children}</>;
}
