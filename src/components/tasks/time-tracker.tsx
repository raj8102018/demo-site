'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  PlayIcon, 
  PauseIcon, 
  SquareIcon, 
  ClockIcon 
} from 'lucide-react';
import { timeTrackingApi } from '@/lib/api/time-tracking';

interface TimeTrackerProps {
  taskId: string;
  estimatedDuration?: string;
  onTimeUpdate?: (taskId: string, timeSpent: number) => void;
  className?: string;
}

export function TimeTracker({ 
  taskId, 
  estimatedDuration, 
  onTimeUpdate,
  className = '' 
}: TimeTrackerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [pausedTime, setPausedTime] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load time tracking status from backend
  useEffect(() => {
    const loadTimeTrackingStatus = async () => {
      try {
        const status = await timeTrackingApi.getTimeTrackingStatus(taskId);
        setTimeSpent(status.actual_duration || 0);
        
        // For this simplified approach, we don't track running/paused state on the server
        // The timer state is purely client-side
      } catch (error) {
        console.error('Error loading time tracking status:', error);
        // Fallback to localStorage for offline support
        const savedTime = localStorage.getItem(`task-time-${taskId}`);
        if (savedTime) {
          setTimeSpent(parseInt(savedTime));
        }
      }
    };

    loadTimeTrackingStatus();
  }, [taskId]);

  // Update time every second when running
  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        if (startTime) {
          const currentTime = Date.now();
          const elapsed = Math.floor((currentTime - startTime) / 1000);
          const totalTime = pausedTime + elapsed;
          setTimeSpent(totalTime);
          
          // Save to localStorage
          localStorage.setItem(`task-time-${taskId}`, totalTime.toString());
          
          // Notify parent component
          onTimeUpdate?.(taskId, totalTime);
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, isPaused, startTime, pausedTime, taskId, onTimeUpdate]);

  const handleStart = async () => {
    try {
      // Validate task exists (optional - for better UX)
      await timeTrackingApi.startTimeTracking(taskId);
      
      if (isPaused) {
        // Resume from pause
        setIsPaused(false);
        setStartTime(Date.now());
      } else {
        // Start fresh
        setIsRunning(true);
        setStartTime(Date.now());
        setPausedTime(timeSpent);
      }
    } catch (error) {
      console.error('Error starting time tracking:', error);
      // Fallback to local tracking
      if (isPaused) {
        setIsPaused(false);
        setStartTime(Date.now());
      } else {
        setIsRunning(true);
        setStartTime(Date.now());
        setPausedTime(timeSpent);
      }
    }
  };

  const handlePause = () => {
    // Pause is purely client-side now
    if (isRunning && !isPaused) {
      setIsPaused(true);
      if (startTime) {
        const currentTime = Date.now();
        const elapsed = Math.floor((currentTime - startTime) / 1000);
        setPausedTime(prev => prev + elapsed);
      }
    }
  };

  const handleStop = async () => {
    try {
      // Calculate total time spent
      let totalTime = pausedTime;
      if (startTime && !isPaused) {
        const currentTime = Date.now();
        const elapsed = Math.floor((currentTime - startTime) / 1000);
        totalTime += elapsed;
      }
      
      // Update backend with total time
      await timeTrackingApi.stopTimeTracking(taskId, totalTime);
      
      // Update local state
      setTimeSpent(totalTime);
      setIsRunning(false);
      setIsPaused(false);
      setStartTime(null);
      setPausedTime(0);
      
      // Save to localStorage as backup
      localStorage.setItem(`task-time-${taskId}`, totalTime.toString());
      
      // Notify parent component
      onTimeUpdate?.(taskId, totalTime);
    } catch (error) {
      console.error('Error stopping time tracking:', error);
      // Fallback to local tracking
      let totalTime = pausedTime;
      if (startTime && !isPaused) {
        const currentTime = Date.now();
        const elapsed = Math.floor((currentTime - startTime) / 1000);
        totalTime += elapsed;
      }
      
      setTimeSpent(totalTime);
      setIsRunning(false);
      setIsPaused(false);
      setStartTime(null);
      setPausedTime(0);
      
      // Save to localStorage as backup
      localStorage.setItem(`task-time-${taskId}`, totalTime.toString());
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    } else {
      return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }
  };

  const getEstimatedMinutes = () => {
    if (!estimatedDuration) return 0;
    const match = estimatedDuration.match(/(\d+)h?(\d+)?m?/);
    if (!match) return 0;
    const hours = parseInt(match[1]) || 0;
    const minutes = parseInt(match[2]) || 0;
    return hours * 60 + minutes;
  };

  const estimatedMinutes = getEstimatedMinutes();
  const timeSpentMinutes = Math.floor(timeSpent / 60);
  const isOverEstimated = estimatedMinutes > 0 && timeSpentMinutes > estimatedMinutes;

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Time Display */}
      <div className="flex items-center space-x-1 text-sm">
        <ClockIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
        <span className={`font-mono ${
          isOverEstimated 
            ? 'text-red-600 dark:text-red-400' 
            : 'text-gray-700 dark:text-gray-300'
        }`}>
          {formatTime(timeSpent)}
        </span>
        {estimatedDuration && (
          <span className="text-gray-500 dark:text-gray-400">
            / {estimatedDuration}
          </span>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center space-x-1">
        {!isRunning ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleStart}
            className="h-8 w-8 p-0 hover:bg-green-100 dark:hover:bg-green-900"
          >
            <PlayIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
          </Button>
        ) : (
          <>
            {!isPaused ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePause}
                className="h-8 w-8 p-0 hover:bg-yellow-100 dark:hover:bg-yellow-900"
              >
                <PauseIcon className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleStart}
                className="h-8 w-8 p-0 hover:bg-green-100 dark:hover:bg-green-900"
              >
                <PlayIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleStop}
              className="h-8 w-8 p-0 hover:bg-red-100 dark:hover:bg-red-900"
            >
              <SquareIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
            </Button>
          </>
        )}
      </div>

      {/* Progress Indicator */}
      {estimatedMinutes > 0 && (
        <div className="w-16 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className={`h-full ${
              isOverEstimated 
                ? 'bg-red-500' 
                : 'bg-green-500'
            }`}
            initial={{ width: 0 }}
            animate={{ 
              width: `${Math.min((timeSpentMinutes / estimatedMinutes) * 100, 100)}%` 
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}
    </div>
  );
}
