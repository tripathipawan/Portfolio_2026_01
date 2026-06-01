'use client';

import { ReactNode, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CursorState {
  x: number;
  y: number;
  state: 'default' | 'hover' | 'text' | 'view';
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [isMobile, setIsMobile] = useState(true);
  const [cursorState, setCursorState] = useState<CursorState>({
    x: 0,
    y: 0,
    state: 'default',
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device is touch-enabled
    const isTouchDevice = () => {
      return (
        (typeof window !== 'undefined' &&
          navigator.maxTouchPoints > 0) ||
        (navigator as any).msMaxTouchPoints > 0
      );
    };

    const isTouch = isTouchDevice();
    setIsMobile(isTouch);

    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      setCursorState((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
      }));
      setIsVisible(true);

      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setCursorState((prev) => ({ ...prev, state: 'hover' }));
      } else if (
        target.tagName === 'H1' ||
        target.tagName === 'H2' ||
        target.tagName === 'H3'
      ) {
        setCursorState((prev) => ({ ...prev, state: 'text' }));
      } else if (target.closest('[data-cursor="view"]')) {
        setCursorState((prev) => ({ ...prev, state: 'view' }));
      } else {
        setCursorState((prev) => ({ ...prev, state: 'default' }));
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (isMobile) return <>{children}</>;

  return (
    <>
      {children}
      {isVisible && (
        <Cursor
          x={cursorState.x}
          y={cursorState.y}
          state={cursorState.state}
        />
      )}
    </>
  );
}

function Cursor({
  x,
  y,
  state,
}: {
  x: number;
  y: number;
  state: string;
}) {
  const getDotSize = () => {
    switch (state) {
      case 'hover':
        return 'w-3 h-3 bg-ember';
      case 'view':
        return 'w-2 h-2 bg-ember';
      default:
        return 'w-2 h-2 bg-bone';
    }
  };

  const getRingSize = () => {
    switch (state) {
      case 'hover':
        return 'w-10 h-10 border-2 border-ember';
      case 'view':
        return 'w-16 h-16 border-2 border-ember';
      case 'text':
        return 'w-8 h-12 border-2 border-bone';
      default:
        return 'w-8 h-8 border-2 border-bone';
    }
  };

  return (
    <>
      {/* Dot */}
      <motion.div
        animate={{ x: x - 4, y: y - 4 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        className={`fixed pointer-events-none z-[10000] rounded-full ${getDotSize()}`}
      />

      {/* Ring */}
      <motion.div
        animate={{ x: x - 20, y: y - 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed pointer-events-none z-[9999] rounded-full ${getRingSize()}`}
      />

      {/* View label */}
      {state === 'view' && (
        <motion.div
          animate={{ x: x - 20, y: y - 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed pointer-events-none z-[10001] text-xs font-mono text-ember font-bold"
        >
          VIEW
        </motion.div>
      )}
    </>
  );
}
