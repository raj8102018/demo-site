'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { KaoriAvatar } from '@/components/ui/kaori-avatar';
import { useOnboarding, OnboardingData } from '@/lib/contexts/onboarding-context';
import { useAuth } from '@/lib/contexts/auth-context';
import { 
  ArrowRight, 
  Sparkles, 
  Target, 
  Zap, 
  Heart,
  Brain,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';

interface OnboardingStepProps {
  onNext: () => void;
  onBack?: () => void;
  onComplete: (data: Partial<OnboardingData>) => void;
  data: Partial<OnboardingData>;
}

// Step 1: Welcome & Personalization
function WelcomeStep({ onNext, onComplete, data }: OnboardingStepProps) {
  const [preferredName, setPreferredName] = useState(data.preferred_name || '');
  const { user } = useAuth();

  const handleNext = () => {
    onComplete({ preferred_name: preferredName || user?.full_name || user?.username });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="text-center">
        <CardHeader className="pb-6">
          <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to Kriyzen! 🚀
          </CardTitle>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            I'm Kaori, your AI productivity coach. I'm here to help you achieve your goals and build lasting habits.
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              What should I call you?
            </label>
            <Input
              value={preferredName}
              onChange={(e) => setPreferredName(e.target.value)}
              placeholder={user?.full_name || user?.username || "Your name"}
              className="w-full"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              This helps me personalize our conversations
            </p>
          </div>
          
          <Button
            onClick={handleNext}
            size="lg"
            className="w-full accent-bg-600 hover:accent-bg-700 text-white"
          >
            <span>Let's get started</span>
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Step 2: Primary Motivation
function MotivationStep({ onNext, onBack, onComplete, data }: OnboardingStepProps) {
  const [selectedMotivation, setSelectedMotivation] = useState(data.primary_motivation || '');

  const motivations = [
    {
      id: 'work_focus',
      title: 'Improve Work Focus',
      description: 'Stay focused and productive at work',
      icon: <Brain className="w-6 h-6" />,
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800'
    },
    {
      id: 'healthy_habits',
      title: 'Build Healthy Habits',
      description: 'Create lasting positive habits',
      icon: <Heart className="w-6 h-6" />,
      color: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800'
    },
    {
      id: 'time_management',
      title: 'Better Time Management',
      description: 'Organize and prioritize your time',
      icon: <Target className="w-6 h-6" />,
      color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800'
    },
    {
      id: 'stress_reduction',
      title: 'Reduce Stress',
      description: 'Find balance and reduce overwhelm',
      icon: <Zap className="w-6 h-6" />,
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800'
    },
    {
      id: 'specific_goals',
      title: 'Achieve Specific Goals',
      description: 'Work towards your big dreams',
      icon: <Sparkles className="w-6 h-6" />,
      color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
    }
  ];

  const handleNext = () => {
    onComplete({ primary_motivation: selectedMotivation });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-4xl mx-auto"
    >
      <Card>
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            What's your primary motivation?
          </CardTitle>
          <p className="text-gray-600 dark:text-gray-400">
            This helps me understand what drives you and how I can best support you
          </p>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {motivations.map((motivation) => (
              <motion.button
                key={motivation.id}
                onClick={() => setSelectedMotivation(motivation.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  selectedMotivation === motivation.id
                    ? `${motivation.color} border-current shadow-lg`
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${motivation.color}`}>
                    {motivation.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {motivation.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {motivation.description}
                    </p>
                  </div>
                  {selectedMotivation === motivation.id && (
                    <CheckCircle className="w-5 h-5 text-current" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
          
          <div className="flex justify-between">
            <Button
              onClick={onBack}
              variant="outline"
              className="accent-border"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!selectedMotivation}
              size="lg"
              className="accent-bg-600 hover:accent-bg-700 text-white"
            >
              <span>Continue</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Step 3: Main Goal
function GoalStep({ onNext, onBack, onComplete, data }: OnboardingStepProps) {
  const [mainGoal, setMainGoal] = useState(data.main_goal || '');

  const handleNext = () => {
    onComplete({ main_goal: mainGoal });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card>
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            What's your main goal right now?
          </CardTitle>
          <p className="text-gray-600 dark:text-gray-400">
            This will be your first goal in Kriyzen. I'll help you break it down into actionable steps.
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Your main goal
            </label>
            <textarea
              value={mainGoal}
              onChange={(e) => setMainGoal(e.target.value)}
              placeholder="e.g., Finish my thesis, Launch my startup, Build a morning routine..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-500 resize-none"
              rows={4}
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Be specific! The more detail you provide, the better I can help you.
            </p>
          </div>
          
          <div className="flex justify-between">
            <Button
              onClick={onBack}
              variant="outline"
              className="accent-border"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!mainGoal.trim()}
              size="lg"
              className="accent-bg-600 hover:accent-bg-700 text-white"
            >
              <span>Continue</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Step 4: Energy Pattern
function EnergyStep({ onNext, onBack, onComplete, data }: OnboardingStepProps) {
  const [energyPattern, setEnergyPattern] = useState(data.energy_pattern || '');

  const patterns = [
    {
      id: 'morning',
      title: 'Morning Person',
      description: 'Most productive in the early hours',
      emoji: '🌅',
      color: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800'
    },
    {
      id: 'evening',
      title: 'Night Owl',
      description: 'Most productive in the evening',
      emoji: '🌙',
      color: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800'
    },
    {
      id: 'mixed',
      title: 'Mixed Pattern',
      description: 'Energy varies throughout the day',
      emoji: '⚡',
      color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800'
    }
  ];

  const handleNext = () => {
    onComplete({ energy_pattern: energyPattern as any });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-3xl mx-auto"
    >
      <Card>
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            When do you feel most energetic?
          </CardTitle>
          <p className="text-gray-600 dark:text-gray-400">
            I'll adapt my suggestions to match your natural energy patterns
          </p>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {patterns.map((pattern) => (
              <motion.button
                key={pattern.id}
                onClick={() => setEnergyPattern(pattern.id)}
                className={`p-6 rounded-xl border-2 transition-all duration-200 text-center ${
                  energyPattern === pattern.id
                    ? `${pattern.color} border-current shadow-lg`
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-4xl mb-3">{pattern.emoji}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {pattern.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {pattern.description}
                </p>
                {energyPattern === pattern.id && (
                  <CheckCircle className="w-5 h-5 text-current mx-auto mt-3" />
                )}
              </motion.button>
            ))}
          </div>
          
          <div className="flex justify-between">
            <Button
              onClick={onBack}
              variant="outline"
              className="accent-border"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!energyPattern}
              size="lg"
              className="accent-bg-600 hover:accent-bg-700 text-white"
            >
              <span>Continue</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Step 5: Current Mood
function MoodStep({ onNext, onBack, onComplete, data }: OnboardingStepProps) {
  const [currentMood, setCurrentMood] = useState(data.current_mood || '');

  const moods = [
    {
      id: 'excited',
      title: 'Excited & Ready',
      description: 'Feeling motivated and ready to tackle challenges',
      emoji: '😊',
      color: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800'
    },
    {
      id: 'focused',
      title: 'Focused & Determined',
      description: 'Clear-headed and ready to work',
      emoji: '😌',
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800'
    },
    {
      id: 'calm',
      title: 'Calm & Centered',
      description: 'Peaceful and balanced',
      emoji: '😌',
      color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800'
    },
    {
      id: 'motivated',
      title: 'Motivated but Need Direction',
      description: 'Eager to start but unsure where to begin',
      emoji: '🤔',
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800'
    },
    {
      id: 'overwhelmed',
      title: 'A Bit Overwhelmed',
      description: 'Feeling stressed and need gentle guidance',
      emoji: '😅',
      color: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800'
    }
  ];

  const handleNext = () => {
    onComplete({ current_mood: currentMood as any });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-4xl mx-auto"
    >
      <Card>
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            How are you feeling right now?
          </CardTitle>
          <p className="text-gray-600 dark:text-gray-400">
            This helps me calibrate our first session and adapt my approach to your current state
          </p>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {moods.map((mood) => (
              <motion.button
                key={mood.id}
                onClick={() => setCurrentMood(mood.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 text-center ${
                  currentMood === mood.id
                    ? `${mood.color} border-current shadow-lg`
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-3xl mb-3">{mood.emoji}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {mood.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {mood.description}
                </p>
                {currentMood === mood.id && (
                  <CheckCircle className="w-5 h-5 text-current mx-auto mt-3" />
                )}
              </motion.button>
            ))}
          </div>
          
          <div className="flex justify-between">
            <Button
              onClick={onBack}
              variant="outline"
              className="accent-border"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!currentMood}
              size="lg"
              className="accent-bg-600 hover:accent-bg-700 text-white"
            >
              <span>Continue</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Step 6: Completion
function CompletionStep({ onComplete, data }: OnboardingStepProps) {
  const { completeOnboarding } = useOnboarding();
  const [isCompleting, setIsCompleting] = useState(false);

  const handleComplete = async () => {
    setIsCompleting(true);
    const finalData: OnboardingData = {
      ...data,
      completed: true,
    } as OnboardingData;
    
    await completeOnboarding(finalData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="text-center">
        <CardHeader className="pb-6">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full accent-bg-100 dark:accent-bg-900/20 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 accent-text-600 dark:accent-text-400" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Perfect! I'm ready to help you succeed 🎉
          </CardTitle>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            I now understand your motivation, energy patterns, and current state. 
            Let's create your personalized productivity plan!
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-left">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Here's what I know about you:
            </h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• <strong>Motivation:</strong> {data.primary_motivation?.replace('_', ' ')}</li>
              <li>• <strong>Energy:</strong> {data.energy_pattern?.replace('_', ' ')}</li>
              <li>• <strong>Current mood:</strong> {data.current_mood?.replace('_', ' ')}</li>
              {data.main_goal && <li>• <strong>Main goal:</strong> {data.main_goal}</li>}
            </ul>
          </div>
          
          <Button
            onClick={handleComplete}
            disabled={isCompleting}
            size="lg"
            className="w-full accent-bg-600 hover:accent-bg-700 text-white"
          >
            {isCompleting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Setting up your dashboard...
              </>
            ) : (
              <>
                <span>View My Dashboard</span>
                <ArrowRight className="ml-2 w-5 h-5" />
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Main Onboarding Flow Component
export function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [onboardingData, setOnboardingData] = useState<Partial<OnboardingData>>({});

  const steps = [
    WelcomeStep,
    MotivationStep,
    GoalStep,
    EnergyStep,
    MoodStep,
    CompletionStep
  ];

  const CurrentStepComponent = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleDataUpdate = (data: Partial<OnboardingData>) => {
    setOnboardingData(prev => ({ ...prev, ...data }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index <= currentStep
                    ? 'accent-bg-500'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <CurrentStepComponent
            key={currentStep}
            onNext={handleNext}
            onBack={currentStep > 0 ? handleBack : undefined}
            onComplete={handleDataUpdate}
            data={onboardingData}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
