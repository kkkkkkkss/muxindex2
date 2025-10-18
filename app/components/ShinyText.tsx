'use client';
import React from 'react';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

/**
 * ShinyText组件 - 实现文字闪亮动画效果
 * 替代reactbits.dev/text-animations/shiny-text组件
 */
export default function ShinyText({ 
  text, 
  disabled = false, 
  speed = 3, 
  className = '' 
}: ShinyTextProps) {
  return (
    <span 
      className={`relative inline-block ${className} ${disabled ? 'opacity-70' : ''}`}
      style={{
        display: 'inline-block',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {text}
      {!disabled && (
        <span
          style={{
            position: 'absolute',
            top: '-50%',
            left: '-50%',
            width: '200%',
            height: '200%',
            background: 'linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 100%)',
            transform: 'rotate(30deg)',
            animation: `shine ${speed}s infinite linear`,
            pointerEvents: 'none',
          }}
        />
      )}
      <style jsx global>{`
        @keyframes shine {
          0% { transform: translateX(-100%) rotate(45deg); opacity: 0.8; }
          50% { opacity: 1; }
          100% { transform: translateX(100%) rotate(45deg); opacity: 0.8; }
        }
      `}</style>
    </span>
  );
}