import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '@/lib/contexts/auth-context';

export interface MoodEntry {
  id: string;
  mood_score: number; // 1-10 scale - REQUIRED
  energy_level?: number; // 1-10 scale - OPTIONAL
  stress_level?: number; // 1-10 scale - OPTIONAL
  mood_label?: string; // Optional label
  notes?: string; // Optional notes
  context: 'session_start' | 'accomplishment' | 'conversation' | 'manual';
  timestamp: Date;
  metadata?: {
    taskId?: string;
    habitId?: string;
    goalId?: string;
    sessionId?: string;
  };
}

interface MoodTrackingOptions {
  onMoodRecorded?: (mood: MoodEntry) => void;
  onSessionStart?: () => void;
}

export function useMoodTracking(options: MoodTrackingOptions = {}) {
  const { user, isSessionActive, lastActivity } = useAuth();
  const [currentMood, setCurrentMood] = useState<MoodEntry | null>(null);
  const [isSessionNew, setIsSessionNew] = useState(false);
  const [showMoodPrompt, setShowMoodPrompt] = useState(false);
  const [hasPromptBeenShown, setHasPromptBeenShown] = useState(false);

  // Session detection logic
  useEffect(() => {
    if (!user || !isSessionActive || hasPromptBeenShown) return;

    const checkForNewSession = () => {
      const now = Date.now();
      const timeSinceLastActivity = now - lastActivity;
      const SESSION_THRESHOLD = 30 * 60 * 1000; // 30 minutes (was 0 for testing)

      // Check if this is a new session (user returned after inactivity)
      if (timeSinceLastActivity > SESSION_THRESHOLD) {
        setIsSessionNew(true);
        setShowMoodPrompt(true);
        setHasPromptBeenShown(true);
        options.onSessionStart?.();
      }
    };

    checkForNewSession();
  }, [user, isSessionActive, lastActivity, options, hasPromptBeenShown]);

  // Listen for manual test trigger
  useEffect(() => {
    const handleTestMoodPrompt = () => {
      console.log('🧪 Manual mood prompt test triggered');
      setIsSessionNew(true);
      setShowMoodPrompt(true);
      setHasPromptBeenShown(true);
      options.onSessionStart?.();
    };

    // Listen for conversational mood prompt from Kaori
    const handleConversationMoodPrompt = (event: CustomEvent) => {
      console.log('💬 Conversational mood prompt triggered by Kaori');
      setIsSessionNew(false); // Not a new session, just conversational
      setShowMoodPrompt(true);
      setHasPromptBeenShown(true);
    };

    window.addEventListener('testMoodPrompt', handleTestMoodPrompt);
    window.addEventListener('showConversationMoodPrompt', handleConversationMoodPrompt as EventListener);
    
    return () => {
      window.removeEventListener('testMoodPrompt', handleTestMoodPrompt);
      window.removeEventListener('showConversationMoodPrompt', handleConversationMoodPrompt as EventListener);
    };
  }, [options]);

  const recordMood = useCallback(async (
    mood_score: number,
    energy_level?: number,
    stress_level?: number,
    context: MoodEntry['context'] = 'manual',
    notes?: string,
    metadata?: MoodEntry['metadata']
  ) => {
    if (!user) return;

    const moodEntry: MoodEntry = {
      id: `mood_${Date.now()}`,
      mood_score, // REQUIRED
      energy_level, // OPTIONAL
      stress_level, // OPTIONAL
      mood_label: context === 'session_start' ? 'session_start' : 
                  context === 'accomplishment' ? 'accomplishment' : 
                  context === 'conversation' ? 'conversation' : 'manual',
      notes,
      context,
      timestamp: new Date(),
      metadata
    };

    try {
      // TODO: Send to backend API
      console.log('📊 Recording mood:', moodEntry);
      
      setCurrentMood(moodEntry);
      setShowMoodPrompt(false);
      setIsSessionNew(false);
      setHasPromptBeenShown(true); // Prevent re-triggering
      
      options.onMoodRecorded?.(moodEntry);
    } catch (error) {
      console.error('Error recording mood:', error);
    }
  }, [user, options]);

  const recordSessionStartMood = useCallback((mood_score: number, energy_level?: number) => {
    recordMood(mood_score, energy_level, undefined, 'session_start');
  }, [recordMood]);

  const recordAccomplishmentMood = useCallback((
    mood_score: number,
    energy_level?: number,
    taskId?: string,
    habitId?: string,
    goalId?: string
  ) => {
    recordMood(mood_score, energy_level, undefined, 'accomplishment', undefined, {
      taskId,
      habitId,
      goalId
    });
  }, [recordMood]);

  const recordConversationMood = useCallback((mood_score: number, energy_level?: number, sessionId?: string) => {
    recordMood(mood_score, energy_level, undefined, 'conversation', undefined, { sessionId });
  }, [recordMood]);

  const dismissMoodPrompt = useCallback(() => {
    console.log('❌ Mood prompt dismissed');
    setShowMoodPrompt(false);
    setIsSessionNew(false);
    setHasPromptBeenShown(true); // Prevent re-triggering
  }, []);

  return {
    currentMood,
    isSessionNew,
    showMoodPrompt,
    recordSessionStartMood,
    recordAccomplishmentMood,
    recordConversationMood,
    dismissMoodPrompt
  };
}
