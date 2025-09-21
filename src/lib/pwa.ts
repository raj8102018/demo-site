// PWA Service Worker Registration (handled by next-pwa)
export function registerServiceWorker() {
  console.log('PWA: Service worker registration is handled by next-pwa plugin');
  console.log('PWA: Manual registration not needed - next-pwa handles this automatically');
}

// PWA Installation prompt
export function showInstallPrompt() {
  if (typeof window !== 'undefined') {
    // Check if the app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return false; // Already installed
    }

    // Check if browser supports PWA installation
    if ('BeforeInstallPromptEvent' in window) {
      return true; // Can show install prompt
    }

    return false;
  }
  return false;
}

// PWA Installation event handler
export function handleInstallPrompt() {
  if (typeof window !== 'undefined') {
    console.log('PWA: Setting up install prompt handlers...');
    console.log('PWA: BeforeInstallPromptEvent supported:', 'BeforeInstallPromptEvent' in window);
    console.log('PWA: Display mode:', window.matchMedia('(display-mode: standalone)').matches ? 'standalone' : 'browser');
    
    let deferredPrompt: any;
    
    window.addEventListener('beforeinstallprompt', (e) => {
      console.log('PWA: beforeinstallprompt event fired!');
      console.log('PWA: Install prompt event:', e);
      
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later
      deferredPrompt = e;
      (window as any).deferredPrompt = e;
      
      // Show install button or banner
      showInstallBanner();
    });

    window.addEventListener('appinstalled', () => {
      console.log('PWA: App was installed successfully!');
      // Hide install banner
      hideInstallBanner();
    });

    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      console.log('PWA: App is already installed (standalone mode)');
    }

    return deferredPrompt;
  }
  return null;
}

// Show install banner
function showInstallBanner() {
  // Create install banner if it doesn't exist
  if (!document.getElementById('pwa-install-banner')) {
    const banner = document.createElement('div');
    banner.id = 'pwa-install-banner';
    banner.className = 'fixed bottom-24 left-4 right-4 z-40 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3 lg:hidden transform transition-all duration-300 ease-in-out';
    banner.innerHTML = `
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <img src="/light_logo_bg_pwa.png" alt="Kriyzen" class="w-6 h-6 rounded-lg">
          <div>
            <p class="text-xs font-medium text-gray-900 dark:text-white">Install Kriyzen</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Add to home screen</p>
          </div>
        </div>
        <div class="flex items-center space-x-2">
          <button id="pwa-install-btn" class="px-2 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700">
            Install
          </button>
          <button id="pwa-dismiss-banner" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(banner);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      hideInstallBanner();
    }, 5000);
    
    // Add click handlers
    document.getElementById('pwa-install-btn')?.addEventListener('click', () => {
      console.log('PWA: Install button clicked');
      const deferredPrompt = (window as any).deferredPrompt;
      console.log('PWA: Deferred prompt available:', !!deferredPrompt);
      
      if (deferredPrompt) {
        console.log('PWA: Calling deferredPrompt.prompt()');
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult: any) => {
          console.log('PWA: User choice result:', choiceResult);
          if (choiceResult.outcome === 'accepted') {
            console.log('PWA: User accepted the install prompt');
          } else {
            console.log('PWA: User dismissed the install prompt');
          }
          (window as any).deferredPrompt = null;
        }).catch((error: any) => {
          console.error('PWA: Error during install prompt:', error);
        });
      } else {
        console.warn('PWA: No deferred prompt available');
      }
    });
    
    document.getElementById('pwa-dismiss-banner')?.addEventListener('click', () => {
      console.log('PWA: Dismiss banner clicked');
      hideInstallBanner();
    });
  }
}

// Hide install banner
function hideInstallBanner() {
  const banner = document.getElementById('pwa-install-banner');
  if (banner) {
    // Add fade out animation
    banner.style.transform = 'translateY(100px)';
    banner.style.opacity = '0';
    setTimeout(() => {
      banner.remove();
    }, 300);
  }
}

// PWA Update notification
export function showUpdateNotification() {
  if (typeof window !== 'undefined') {
    const notification = document.createElement('div');
    notification.id = 'pwa-update-notification';
    notification.className = 'fixed top-4 right-4 z-50 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg';
    notification.innerHTML = `
      <div class="flex items-center space-x-2">
        <span class="text-sm">New version available!</span>
        <button id="pwa-update-btn" class="text-sm underline">Update</button>
        <button id="pwa-dismiss-btn" class="text-sm">×</button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add click handlers
    document.getElementById('pwa-update-btn')?.addEventListener('click', () => {
      window.location.reload();
    });
    
    document.getElementById('pwa-dismiss-btn')?.addEventListener('click', () => {
      notification.remove();
    });
    
    // Auto-dismiss after 10 seconds
    setTimeout(() => {
      notification.remove();
    }, 10000);
  }
}

// Check if app is running in standalone mode
export function isStandalone() {
  if (typeof window !== 'undefined') {
    return window.matchMedia('(display-mode: standalone)').matches || 
           (window.navigator as any).standalone === true;
  }
  return false;
}

// Get PWA installation status
export function getInstallationStatus() {
  if (typeof window !== 'undefined') {
    return {
      isInstalled: isStandalone(),
      canInstall: showInstallPrompt(),
      isOnline: navigator.onLine
    };
  }
  return {
    isInstalled: false,
    canInstall: false,
    isOnline: false
  };
}
