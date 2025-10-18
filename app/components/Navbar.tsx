'use client';
import { useState } from 'react';
import CardNav from './CardNav';
import { usePathname, useRouter } from 'next/navigation';

/**
 * 导航栏组件 - 使用CardNav实现
 * 功能：提供网站主要页面的导航链接，具有悬停动画效果和国际化支持
 */
export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 导航项目配置
  const navItems = [
    {
      label: '首页',
      link: '/',
      bgColor: '#0070f3',
      textColor: 'white'
    },
    {
      label: '公司业务',
      link: '/company',
      bgColor: '#0070f3',
      textColor: 'white'
    },
    {
      label: '关于我们',
      link: '/about',
      bgColor: '#0070f3',
      textColor: 'white'
    },
    {
      label: '联系我们',
      link: '/contact',
      bgColor: '#0070f3',
      textColor: 'white'
    }
  ];

  return (
    <CardNav
      logo="/images/logo/mx_logo.jpg"
      logoAlt="公司Logo"
      companyName="杭州沐睎网络科技"
      items={navItems}
      className="shadow-sm"
      baseColor="rgba(255, 255, 255, 0.9)"
      menuColor="#333"
      buttonBgColor="#0070f3"
      buttonTextColor="white"
    />
  );
}