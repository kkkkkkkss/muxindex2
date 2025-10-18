'use client';

import { useState, useEffect } from 'react';
import './SimpleCarousel.css';

interface SimpleCarouselProps {
  autoplay?: boolean;
  autoplayInterval?: number;
  pauseOnHover?: boolean;
}

const SimpleCarousel: React.FC<SimpleCarouselProps> = ({
  autoplay = true,
  autoplayInterval = 3000,
  pauseOnHover = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  
  // 使用本地图片
  const images = [
    '/images/office/office_space1.jpg',
    '/images/office/office_space2.jpg',
    '/images/office/office_space3.jpg',
    '/images/office/office_space4.jpg',
    '/images/office/office_space5.jpg'
  ];

  // 自动播放逻辑
  useEffect(() => {
    if (!autoplay || (pauseOnHover && isHovered)) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval, pauseOnHover, isHovered, images.length]);

  // 手动导航到指定索引
  const navigateTo = (index: number) => {
    setCurrentIndex(index);
  };

  // 导航到上一张
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // 导航到下一张
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div 
      className="simple-carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="carousel-container">
        <div 
          className="carousel-slides"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            transition: 'transform 0.5s ease'
          }}
        >
          {images.map((src, index) => (
            <div key={index} className="carousel-slide">
              <img 
                src={src} 
                alt={`Slide ${index + 1}`} 
                className="carousel-image"
              />
            </div>
          ))}
        </div>
        
        {/* 导航按钮 */}
        <button 
          className="carousel-nav-btn prev"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          &lt;
        </button>
        <button 
          className="carousel-nav-btn next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          &gt;
        </button>
        
        {/* 指示器 */}
        <div className="carousel-indicators">
          {images.map((_, index) => (
            <button
              key={index}
              className={`indicator ${currentIndex === index ? 'active' : ''}`}
              onClick={() => navigateTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SimpleCarousel;