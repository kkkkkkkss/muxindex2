'use client';
import React, { useState, useRef, useEffect } from 'react';

interface ClickSparkProps {
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  easing?: string;
  extraScale?: number;
  children: React.ReactNode;
}

const ClickSpark: React.FC<ClickSparkProps> = ({
  sparkColor = '#87CEEB', // 粉蓝色
  sparkSize = 2, // 减小火花大小
  sparkRadius = 2, // 减小扩散范围，变成小小一圈
  sparkCount = 12, // 增加火花数量使效果更密集
  duration = 1000, // 缩短持续时间
  easing = 'ease-out',
  extraScale = 1.2, // 减小额外缩放
  children
}) => {
  const [sparks, setSparks] = useState<Array<{ id: number; x: number; y: number; rotation: number; scale: number }>>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const startTimeRef = useRef<number | undefined>(undefined);

  const createSparks = (x: number, y: number) => {
    const newSparks = Array.from({ length: sparkCount }, (_, index) => ({
      id: Date.now() + index,
      x,
      y,
      rotation: (index / sparkCount) * 360,
      scale: 0
    }));
    setSparks(prev => [...prev, ...newSparks]);
    startTimeRef.current = performance.now();
    animateSparks();
  };

  const animateSparks = () => {
    if (!startTimeRef.current) return;
    
    const now = performance.now();
    const elapsed = now - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);
    
    // 应用缓动函数
    let easedProgress = progress;
    if (easing === 'ease-out') {
      easedProgress = 1 - Math.pow(1 - progress, 3);
    }
    
    setSparks(prev => {
      const updatedSparks = prev.map(spark => {
        // 计算火花的缩放和位置
        const scale = Math.sin(easedProgress * Math.PI) * extraScale;
        const distance = easedProgress * sparkRadius;
        const radians = (spark.rotation * Math.PI) / 180;
        
        return {
          ...spark,
          scale,
          x: spark.x + Math.cos(radians) * distance,
          y: spark.y + Math.sin(radians) * distance
        };
      });
      
      // 移除动画完成的火花
      if (progress === 1) {
        return [];
      }
      
      return updatedSparks;
    });
    
    if (progress < 1) {
      animationFrameRef.current = requestAnimationFrame(animateSparks);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    createSparks(x, y);
  };

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div ref={containerRef} onClick={handleClick} style={{ position: 'relative', display: 'block', width: '100%' }}>
      {children}
      {sparks.map(spark => (
        <div
          key={spark.id}
          style={{
            position: 'absolute',
            left: `${spark.x}px`,
            top: `${spark.y}px`,
            width: `${sparkSize}px`,
            height: `${sparkSize}px`,
            backgroundColor: sparkColor,
            borderRadius: '50%',
            transform: `translate(-50%, -50%) scale(${spark.scale}) rotate(${spark.rotation}deg)`,
            opacity: spark.scale > 0 ? 1 : 0,
            pointerEvents: 'none',
          }}
        />
      ))}
    </div>
  );
};

export default ClickSpark;