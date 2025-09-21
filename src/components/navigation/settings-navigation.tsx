import { 
  ArrowLeftIcon,
  UserIcon,
  ShieldCheckIcon,
  BellIcon,
  PaintbrushIcon
} from 'lucide-react';

export interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  mobile?: boolean; // Show in mobile bottom nav
}

export const settingsNavigation: NavigationItem[] = [
  { name: 'Back to Dashboard', href: '/dashboard', icon: ArrowLeftIcon },
  { name: 'Profile', href: '/settings?section=profile', icon: UserIcon },
  { name: 'Account & Security', href: '/settings?section=account', icon: ShieldCheckIcon },
  { name: 'Notifications', href: '/settings?section=notifications', icon: BellIcon },
  { name: 'Appearance', href: '/settings?section=appearance', icon: PaintbrushIcon },
];
