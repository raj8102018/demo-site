'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  side?: 'left' | 'right' | 'top' | 'bottom';
  disabled?: boolean;
}

export function Tooltip({ children, content, side = 'right', disabled = false }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const updatePosition = () => {
    if (!triggerRef.current || !tooltipRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const gap = 8;

    let top = 0;
    let left = 0;

    switch (side) {
      case 'right':
        top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
        left = triggerRect.right + gap;
        break;
      case 'left':
        top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
        left = triggerRect.left - tooltipRect.width - gap;
        break;
      case 'top':
        top = triggerRect.top - tooltipRect.height - gap;
        left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
        break;
      case 'bottom':
        top = triggerRect.bottom + gap;
        left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
        break;
    }

    // Ensure tooltip stays within viewport
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (left < 0) left = gap;
    if (left + tooltipRect.width > viewportWidth) left = viewportWidth - tooltipRect.width - gap;
    if (top < 0) top = gap;
    if (top + tooltipRect.height > viewportHeight) top = viewportHeight - tooltipRect.height - gap;

    setPosition({ top, left });
  };

  useEffect(() => {
    // Check if we're on desktop (lg breakpoint and above)
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    
    return () => {
      window.removeEventListener('resize', checkIsDesktop);
    };
  }, []);

  useEffect(() => {
    if (isVisible && isDesktop) {
      updatePosition();
      const handleResize = () => updatePosition();
      const handleScroll = () => updatePosition();
      
      window.addEventListener('resize', handleResize);
      window.addEventListener('scroll', handleScroll, true);
      
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', handleScroll, true);
      };
    }
  }, [isVisible, side, isDesktop]);

  const handleMouseEnter = () => {
    if (!disabled && isDesktop) {
      setIsVisible(true);
    }
  };

  const handleMouseLeave = () => {
    setIsVisible(false);
  };

  const tooltipElement = isVisible ? (
    <div
      ref={tooltipRef}
      className="fixed z-[9999] px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-md pointer-events-none whitespace-nowrap shadow-lg"
      style={{
        top: position.top,
        left: position.left,
      }}
    >
      {content}
      {/* Arrow */}
      <div
        className={`absolute w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45 ${
          side === 'right' ? 'left-0 top-1/2 -translate-y-1/2 -translate-x-1' :
          side === 'left' ? 'right-0 top-1/2 -translate-y-1/2 translate-x-1' :
          side === 'top' ? 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1' :
          'top-0 left-1/2 -translate-x-1/2 -translate-y-1'
        }`}
      />
    </div>
  ) : null;

  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onBlur={handleMouseLeave}
        className="inline-block"
      >
        {children}
      </div>
      {typeof window !== 'undefined' && isDesktop && createPortal(tooltipElement, document.body)}
    </>
  );
}
