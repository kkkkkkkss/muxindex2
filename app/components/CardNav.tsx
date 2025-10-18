'use client';
import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';

interface CardNavItem {
  label: string;
  bgColor?: string;
  textColor?: string;
  link: string;
  onClick?: () => void;
}

interface CardNavProps {
  logo: string;
  logoAlt: string;
  companyName: string;
  items: CardNavItem[];
  className?: string;
  ease?: string;
  baseColor?: string;
  menuColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
}

export default function CardNav({
  logo,
  logoAlt,
  companyName,
  items,
  className = '',
  ease = 'power3.out',
  baseColor = '#fff',
  menuColor,
  buttonBgColor = '#111',
  buttonTextColor = 'white'
}: CardNavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // 增强的响应式检测
  useEffect(() => {
    const checkIsMobile = () => {
      // 更精确的响应式断点检测
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    // 确保动画在移动设备上的性能
    if (isMobile) {
      setActiveItem(null);
    }
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) {
      setIsMenuOpen(false);
    }
  }, [isMobile]);

  const handleMouseEnter = (index: number) => {
    setActiveItem(index);
    
    // GSAP animation for hover effect
    const timeline = gsap.timeline();
    const item = document.querySelector(`[data-nav-item="${index}"]`);
    if (item) {
      timeline
        .to(item, {
          scale: 1.05,
          duration: 0.2,
          ease: ease
        });
    }
  };

  const handleMouseLeave = () => {
    setActiveItem(null);
    
    // Reset animation
    const timeline = gsap.timeline();
    items.forEach((_, index) => {
      const item = document.querySelector(`[data-nav-item="${index}"]`);
      if (item) {
        timeline
          .to(item, {
            scale: 1,
            duration: 0.2,
            ease: ease
          });
      }
    });
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    
    // Mobile menu animation
    const timeline = gsap.timeline();
    const menu = document.querySelector('.mobile-menu');
    if (menu) {
      if (isMenuOpen) {
        timeline
          .to(menu, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: ease
          });
      } else {
        timeline
          .fromTo(menu, 
            { height: 0, opacity: 0 },
            { height: 'auto', opacity: 1, duration: 0.3, ease: ease }
          );
      }
    }
  };

  return (
    <nav 
      className={`sticky top-0 z-50 ${className}`}
      style={{ backgroundColor: baseColor }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo and Company Name */}
          <Link href="/" className="flex items-center gap-2">
            <img 
              src={logo} 
              alt={logoAlt} 
              className="h-8 w-auto max-h-8"
            />
            <span className="font-bold text-lg text-gray-800 hidden sm:inline-block">{companyName}</span>
            <span className="font-bold text-base text-gray-800 sm:hidden">{companyName}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {items.map((item, index) => {
              if (item.onClick) {
                return (
                  <button
                    key={index}
                    data-nav-item={index}
                    onClick={item.onClick}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${activeItem === index ? 'scale-105' : ''}`}
                    style={{
                      backgroundColor: activeItem === index ? (item.bgColor || buttonBgColor) : 'transparent',
                      color: activeItem === index ? (item.textColor || buttonTextColor) : 'inherit',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    {item.label}
                  </button>
                );
              } else {
                return (
                  <Link
                    key={index}
                    href={item.link}
                    data-nav-item={index}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${activeItem === index ? 'scale-105' : ''}`}
                    style={{
                      backgroundColor: activeItem === index ? (item.bgColor || buttonBgColor) : 'transparent',
                      color: activeItem === index ? (item.textColor || buttonTextColor) : 'inherit'
                    }}
                  >
                    {item.label}
                  </Link>
                );
              }
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl focus:outline-none"
            style={{ color: menuColor || 'inherit' }}
            onClick={toggleMenu}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-menu overflow-hidden md:hidden transition-all duration-300 ${isMobile && isMenuOpen ? 'block' : 'hidden'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-3">
            {items.map((item, index) => (
              item.onClick ? (
                <button
                  key={index}
                  onClick={() => {
                    if (item.onClick) {
                      item.onClick();
                    }
                    toggleMenu();
                  }}
                  className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 text-left w-full text-left`}
                  style={{
                    backgroundColor: item.bgColor || 'transparent',
                    color: item.textColor || 'inherit',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={index}
                  href={item.link}
                  onClick={toggleMenu}
                  className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 text-left`}
                  style={{
                    backgroundColor: item.bgColor || 'transparent',
                    color: item.textColor || 'inherit'
                  }}
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}