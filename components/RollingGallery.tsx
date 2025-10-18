'use client';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, AnimatePresence } from 'framer-motion';
import './RollingGallery.css';

// 使用public/images/office文件夹中的本地图片
const IMGS: string[] = [
  '/images/office/office_space1.jpg',
  '/images/office/office_space2.jpg',
  '/images/office/office_space3.jpg',
  '/images/office/office_space4.jpg',
  '/images/office/office_space5.jpg'
];

interface RollingGalleryProps {
  autoplay?: boolean;
  pauseOnHover?: boolean;
  images?: string[];
}

const RollingGallery: React.FC<RollingGalleryProps> = ({ 
  autoplay = true, 
  pauseOnHover = true,
  images = [] 
}) => {
  // 使用传入的图片或默认图片
  const displayImages = images.length > 0 ? images : IMGS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 自动播放功能
  useEffect(() => {
    if (autoplay && !isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === displayImages.length - 1 ? 0 : prevIndex + 1
        );
      }, 3000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoplay, isHovered, displayImages.length]);

  // 处理鼠标悬停
  const handleMouseEnter = () => {
    if (pauseOnHover) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) {
      setIsHovered(false);
    }
  };

  return (
    <div 
      className="gallery-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="gallery-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="gallery-image-wrapper"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={displayImages[currentIndex]}
              alt={`Gallery image ${currentIndex + 1}`}
              className="gallery-image"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://picsum.photos/800/600'; // 回退图片
              }}
            />
          </motion.div>
        </AnimatePresence>
        
        {/* 指示器 */}
        <div className="gallery-indicators">
          {displayImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RollingGallery;