import { 
  HomeIcon, 
  CheckSquareIcon, 
  TargetIcon, 
  BarChart3Icon,
  SettingsIcon,
  RepeatIcon
} from 'lucide-react';

export interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  mobile?: boolean; // Show in mobile bottom nav
}

export const mainNavigation: NavigationItem[] = [
  { name: 'Today', href: '/dashboard', icon: HomeIcon, mobile: true },
  { name: 'Tasks', href: '/tasks', icon: CheckSquareIcon, mobile: true },
  { name: 'Goals', href: '/goals', icon: TargetIcon, mobile: true },
  { name: 'Habits', href: '/habits', icon: RepeatIcon, mobile: true },
  { name: 'Insights', href: '/insights', icon: BarChart3Icon },
  { name: 'Settings', href: '/settings', icon: SettingsIcon },
];
