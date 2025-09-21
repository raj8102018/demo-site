'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'default' | 'card' | 'text' | 'avatar' | 'button';
}

const skeletonVariants = {
  animate: {
    opacity: [0.4, 0.8, 0.4],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export function Skeleton({ className, variant = 'default' }: SkeletonProps) {
  const baseClasses = 'bg-gray-200 dark:bg-gray-700 rounded';
  
  const variantClasses = {
    default: 'h-4 w-full',
    card: 'h-32 w-full',
    text: 'h-4 w-3/4',
    avatar: 'h-10 w-10 rounded-full',
    button: 'h-10 w-24',
  };

  return (
    <motion.div
      className={cn(baseClasses, variantClasses[variant], className)}
      variants={skeletonVariants as any}
      animate="animate"
    />
  );
}

// Pre-built skeleton components for common patterns
export function TaskSkeleton() {
  return (
    <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
      <Skeleton variant="default" className="h-4 w-4 rounded" />
      <div className="flex-1 space-y-2">
        <Skeleton variant="text" />
        <Skeleton variant="text" className="w-1/2" />
      </div>
      <Skeleton variant="button" className="h-8 w-8 rounded" />
    </div>
  );
}

export function HabitCardSkeleton() {
  return (
    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
      <div className="flex items-center justify-between mb-3">
        <Skeleton variant="text" className="w-1/2" />
        <Skeleton variant="avatar" />
      </div>
      <Skeleton variant="default" className="h-8 w-16 mb-2" />
      <Skeleton variant="text" className="w-3/4" />
    </div>
  );
}

export function GoalCardSkeleton() {
  return (
    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
      <div className="flex items-center justify-between mb-3">
        <Skeleton variant="text" className="w-1/2" />
        <Skeleton variant="avatar" />
      </div>
      <Skeleton variant="default" className="h-3 w-full mb-2" />
      <Skeleton variant="text" className="w-1/4" />
      <div className="mt-3 space-y-1">
        <Skeleton variant="text" className="w-full" />
        <Skeleton variant="text" className="w-3/4" />
        <Skeleton variant="text" className="w-1/2" />
      </div>
    </div>
  );
}

export function MetricCardSkeleton() {
  return (
    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
      <Skeleton variant="text" className="w-1/2 mb-2" />
      <Skeleton variant="default" className="h-8 w-16 mb-1" />
      <Skeleton variant="text" className="w-3/4" />
    </div>
  );
}

