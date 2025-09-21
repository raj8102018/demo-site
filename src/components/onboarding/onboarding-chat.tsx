'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '../ui/chat-message';
import { QuickReply } from '../ui/quick-reply';
import { Button } from '../ui/button';
import { KaoriAvatar } from '../ui/kaori-avatar';
import { useOnboarding, OnboardingData } from '@/lib/contexts/onboarding-context';
import { ArrowRight, Sparkles } from 'lucide-react';

interface OnboardingStep {
  id: string;
  message: string;
  options?: string[];
  field: keyof OnboardingData;
  delay?: number;
}

const onboardingSteps: OnboardingStep[] = [
  {
    id: 'welcome',
    message: "Hi there! I'm Kaori, your AI productivity coach. I'm here to help you achieve your goals and build lasting habits. Let's get to know each other better! 🚀",
    delay: 1000,
    field: 'primary_motivation',
  },
  {
    id: 'motivation',
    message: "What's your primary motivation for using Kriyzen? This helps me understand what drives you and how I can best support you.",
    options: [
      'Improve work focus',
      'Build healthy habits',
      'Better time management',
      'Reduce stress',
      'Achieve specific goals',
    ],
    field: 'primary_motivation',
  },
  {
    id: 'energy',
    message: "Great! Now, I'd love to know about your energy patterns. When do you feel most productive and energetic?",
    options: [
      'Morning person (early bird)',
      'Night owl (evening person)',
      'Mixed (varies by day)',
    ],
    field: 'energy_pattern',
  },
  {
    id: 'mood',
    message: "Perfect! One last question - how are you feeling right now? This helps me calibrate our first session together.",
    options: [
      'Excited and ready to go!',
      'Focused and determined',
      'Calm and centered',
      'Motivated but need direction',
      'A bit overwhelmed',
    ],
    field: 'current_mood',
  },
  {
    id: 'complete',
    message: "Wonderful! I have everything I need to get started. I'm excited to be your productivity partner and help you achieve your goals. Let's build your first personalized plan! ✨",
    delay: 500,
    field: 'completed',
  },
];

export function OnboardingChat() {
  const [currentStep, setCurrentStep] = useState(0);
  const [onboardingData, setOnboardingData] = useState<Partial<OnboardingData>>({});
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Always call hooks in the same order
  const { completeOnboarding } = useOnboarding();

  const currentStepData = onboardingSteps[currentStep];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return; // Don't run effect until mounted
    
    if (currentStepData.delay) {
      const timer = setTimeout(() => {
        if (currentStepData.options) {
          setShowQuickReplies(true);
        } else if (currentStep === onboardingSteps.length - 1) {
          setIsComplete(true);
        } else {
          // Auto-advance to next step if no options and not the last step
          setTimeout(() => {
            setCurrentStep(prev => prev + 1);
          }, 1000);
        }
      }, currentStepData.delay + (currentStepData.message.length * 30));

      return () => clearTimeout(timer);
    } else if (currentStepData.options) {
      setShowQuickReplies(true);
    } else if (currentStep < onboardingSteps.length - 1) {
      // Auto-advance to next step if no options and not the last step
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1000);
    }
  }, [currentStep, currentStepData, mounted]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading Kaori...</p>
        </div>
      </div>
    );
  }

  const handleOptionSelect = (option: string) => {
    const field = currentStepData.field as keyof OnboardingData;
    setOnboardingData(prev => ({
      ...prev,
      [field]: option.toLowerCase().replace(/[^a-z0-9]/g, '_'),
    }));

    setShowQuickReplies(false);

    // Move to next step
    if (currentStep < onboardingSteps.length - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 500);
    } else {
      // Complete onboarding
      setTimeout(() => {
        const finalData: OnboardingData = {
          primary_motivation: onboardingData.primary_motivation || 'general_productivity',
          energy_pattern: (onboardingData.energy_pattern as any) || 'mixed',
          current_mood: (onboardingData.current_mood as any) || 'focused',
          completed: true,
        };
        completeOnboarding(finalData);
      }, 1000);
    }
  };

  const handleComplete = () => {
    const finalData: OnboardingData = {
      primary_motivation: onboardingData.primary_motivation || 'general_productivity',
      energy_pattern: (onboardingData.energy_pattern as any) || 'mixed',
      current_mood: (onboardingData.current_mood as any) || 'focused',
      completed: true,
    };
    completeOnboarding(finalData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl mx-auto h-full max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center space-x-3 mb-4"
          >
            <div className="flex-shrink-0">
              <KaoriAvatar size="lg" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Kaori</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Your AI Productivity Coach</p>
            </div>
          </motion.div>
        </div>

        {/* Chat Container */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6 flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto space-y-4">
            {onboardingSteps.slice(0, currentStep + 1).map((step, index) => (
              <div key={step.id}>
                <ChatMessage
                  message={step.message}
                  isKaori={true}
                  isTyping={index === currentStep}
                  delay={index === currentStep ? 0 : 0}
                />
                
                {index === currentStep && showQuickReplies && step.options && (
                  <QuickReply
                    options={step.options}
                    onSelect={handleOptionSelect}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Complete Button */}
          <AnimatePresence>
            {isComplete && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center mt-6 flex-shrink-0"
              >
                <Button
                  onClick={handleComplete}
                  size="lg"
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <span>View My Dashboard</span>
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mt-4 space-x-1.5">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                index <= currentStep
                  ? 'bg-emerald-400'
                  : 'bg-gray-300 dark:bg-gray-600'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
