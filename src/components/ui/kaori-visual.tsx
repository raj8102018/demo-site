'use client';

import React from 'react';
import { Lock, BrainCircuit, Sparkles, Mic, Send } from 'lucide-react';

export function KaoriVisual() {
  return (
    <div className="relative w-[28rem] h-96 mx-auto">
      {/* Insight Card 1 (Back - Privacy) */}
      <div className="absolute top-10 left-0 w-64 rounded-xl bg-white dark:bg-gray-800 p-4 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700/10 transform -rotate-6">
        <div className="flex items-center gap-x-2">
          <div className="p-1.5 bg-gray-100 dark:bg-gray-700 rounded-md">
            <Lock className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          </div>
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">On-Device Insight</h3>
        </div>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Your mood and task data are processed locally to ensure your privacy.
        </p>
      </div>

      {/* Insight Card 2 (Middle - Reinforcement Learning) */}
      <div className="absolute top-0 right-0 w-72 rounded-xl bg-white dark:bg-gray-800 p-4 shadow-xl ring-1 ring-gray-900/10 dark:ring-gray-700/10 transform rotate-3">
        <div className="flex items-center gap-x-2">
          <div className="p-1.5 bg-orange-100 dark:bg-orange-900/20 rounded-md">
            <BrainCircuit className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          </div>
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">Adaptive Strategy</h3>
        </div>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          I'm learning you complete 'deep work' tasks 3x faster in the morning. I'll start scheduling them then.
        </p>
      </div>

      {/* Kaori Chat Mockup (Front - Proactive Coaching) */}
      <div className="relative left-1/2 -translate-x-1/2 top-20 w-full max-w-sm rounded-2xl bg-white dark:bg-gray-800 p-4 shadow-2xl ring-1 ring-gray-900/10 dark:ring-gray-700/10 z-10">
        <div className="flex items-center space-x-3 border-b border-gray-200 dark:border-gray-700 pb-3 mb-3">
          <div className="h-10 w-10 rounded-full bg-emerald-600 flex items-center justify-center text-white flex-shrink-0">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">Kaori Assistant</h2>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Online</p>
          </div>
        </div>
        <div className="space-y-4 text-sm">
          <div className="flex justify-start">
            <p className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg rounded-bl-none max-w-xs text-gray-800 dark:text-gray-200">
              Hey Alex! I've noticed you haven't scheduled your 'Learn Python' goal this week. Your energy is high right now - it's a great time to tackle it. Want to block out an hour?
            </p>
          </div>
          <div className="flex justify-end">
            <p className="bg-emerald-600 text-white p-3 rounded-lg rounded-br-none max-w-xs">
              Good call. Let's do it.
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-2">
          <input 
            type="text" 
            className="w-full rounded-full border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 py-2 pl-4 pr-4 text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400" 
            placeholder="Message Kaori..."
          />
          <button className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600">
            <Mic className="h-5 w-5" />
          </button>
          <button className="p-2.5 rounded-full bg-emerald-600 text-white hover:bg-emerald-700">
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
