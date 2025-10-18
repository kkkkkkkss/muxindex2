'use client'

import Link from 'next/link';
import { useState } from 'react';
import FadeContent from '../components/FadeContent';
import SimpleCarousel from '../../components/SimpleCarousel';
import ClickSpark from '../../components/ClickSpark';

/**
 * 关于我们页面
 * 展示公司简介、公司信息、公司文化和公司特色
 */
export default function AboutPage() {
  // 图片数据 - 为后续图片组件准备
  
  return (
      <div className="min-h-screen bg-gray-50">
        <ClickSpark sparkColor="#38bdf8">
          {/* 页面标题 */}
          <div className="bg-gradient-to-r from-sky-200 to-pink-100 text-gray-800 py-16">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0}>
            <h1 className="text-4xl font-bold mb-4">关于我们</h1>
            <p className="text-xl opacity-90">了解我们的公司、文化和团队</p>
          </FadeContent>
        </div>
      </div>

      {/* 公司简介 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between gap-12 items-center">
            {/* 公司介绍 */}
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400}>
              <div className="lg:w-[100%]">
                  <h2 className="text-3xl font-bold mb-6">公司简介</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  我们是一家专注于提供高质量技术解决方案的创新公司，致力于为客户创造价值。
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  凭借多年的行业经验和专业团队，我们能够应对各种复杂的技术挑战，提供定制化的解决方案。
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-primary">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h8V2.75a.75.75 0 011.5 0V4h2.25a.75.75 0 01.75.75v15.5a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75V4.75A.75.75 0 013.75 4H6V2.75A.75.75 0 015.75 2zm-1.5 5.5c0-.69.56-1.25 1.25-1.25H7v2.5H5.5a1.25 1.25 0 00-1.25 1.25v1a1.25 1.25 0 001.25 1.25h6.5a1.25 1.25 0 001.25-1.25v-1A1.25 1.25 0 0012 7.75H11V6.5h1.5a1.25 1.25 0 011.25 1.25v1a1.25 1.25 0 01-1.25 1.25H6.5A1.25 1.25 0 015.25 9V7.75zm3.75 7a1 1 0 100 2h6a1 1 0 100-2H9z" clipRule="evenodd" />
                    </svg>
                    <span>成立于2015年</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm0-2a2.5 2.5 0 10-5 0 2.5 2.5 0 005 0zM9.5 16.5v-6a4.502 4.502 0 019 0v6a3.75 3.75 0 11-7.39 1.457.75.75 0 01-1.22 0A3.75 3.75 0 019.5 16.5z" />
                      <path d="M3 15.75a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm0 3a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm0-6a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm0-3a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm18 9a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zm0-3a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zm0-6a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zm0-3a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75z" />
                    </svg>
                    <span>50+专业团队成员</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12.963 3.924c.09-.542.56-.924 1.119-.924h2.55a1.25 1.25 0 011.25 1.25v2.55a1.25 1.25 0 01-.924 1.119l-4.584.841a4.5 4.5 0 01-1.423 0L3.924 8.963A1.25 1.25 0 013 7.844V5.294a1.25 1.25 0 011.25-1.25h2.55a1.25 1.25 0 011.119.924l.841 4.584a4.5 4.5 0 010 1.423l-.841 4.584A1.25 1.25 0 016.8 18.75H4.25A1.25 1.25 0 013 17.5v-2.55a1.25 1.25 0 01.924-1.119l4.584-.841a4.5 4.5 0 011.423 0l4.584.841c.542.09.924.56.924 1.119v2.55a1.25 1.25 0 01-1.25 1.25h-2.55a1.25 1.25 0 01-1.119-.924l-.841-4.584a4.5 4.5 0 010-1.423l.841-4.584z" clipRule="evenodd" />
                    </svg>
                    <span>200+成功案例</span>
                  </div>
                </div>
              </div>
            </FadeContent>
            
            {/* 图片画廊 - 根据reactbits.dev的RollingGallery组件实现 */}
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600}>
              <div className="lg:w-[90%] h-[350px]">
                <SimpleCarousel autoplay={true} pauseOnHover={true} autoplayInterval={4000} />
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* 公司信息 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">公司信息</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                了解我们的基本信息，包括联系方式、办公时间等
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400} blur={true}>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4 text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                  </svg>
                  <h3 className="text-xl font-semibold">公司地址</h3>
                </div>
                <p className="text-gray-700">北京市朝阳区建国路88号</p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={500} blur={true}>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4 text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h8V2.75a.75.75 0 011.5 0V4h2.25a.75.75 0 01.75.75v15.5a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75V4.75A.75.75 0 013.75 4H6V2.75A.75.75 0 015.75 2zm-1.5 5.5c0-.69.56-1.25 1.25-1.25H7v2.5H5.5a1.25 1.25 0 00-1.25 1.25v1a1.25 1.25 0 001.25 1.25h6.5a1.25 1.25 0 001.25-1.25v-1A1.25 1.25 0 0012 7.75H11V6.5h1.5a1.25 1.25 0 011.25 1.25v1a1.25 1.25 0 01-1.25 1.25H6.5A1.25 1.25 0 015.25 9V7.75zm3.75 7a1 1 0 100 2h6a1 1 0 100-2H9z" clipRule="evenodd" />
                  </svg>
                  <h3 className="text-xl font-semibold">成立日期</h3>
                </div>
                <p className="text-gray-700">2015年3月15日</p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600} blur={true}>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4 text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0 2C5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12-5.373 12-12 12z" />
                    <path d="M12 6v6l4.5 2.25" />
                  </svg>
                  <h3 className="text-xl font-semibold">工作时间</h3>
                </div>
                <p className="text-gray-700">周一至周五 9:00-18:00</p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={700} blur={true}>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4 text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm0-2a2.5 2.5 0 10-5 0 2.5 2.5 0 005 0zM9.5 16.5v-6a4.502 4.502 0 019 0v6a3.75 3.75 0 11-7.39 1.457.75.75 0 01-1.22 0A3.75 3.75 0 019.5 16.5z" />
                      <path d="M3 15.75a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm0 3a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm0-6a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm0-3a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm18 9a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zm0-3a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zm0-6a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zm0-3a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75z" />
                  </svg>
                  <h3 className="text-xl font-semibold">公司规模</h3>
                </div>
                <p className="text-gray-700">50-100人</p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={800} blur={true}>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4 text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M1.5 8.67v8.66a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.469a3 3 0 01-3.144 0L1.5 8.67z" />
                    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                  </svg>
                  <h3 className="text-xl font-semibold">联系电话</h3>
                </div>
                <p className="text-gray-700">010-88888888</p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={900} blur={true}>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4 text-primary">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.017-3.714v-2.155z" />
                  </svg>
                  <h3 className="text-xl font-semibold">电子邮箱</h3>
                </div>
                <p className="text-gray-700">contact@company.com</p>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* 公司文化 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">公司文化</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                我们的核心价值观和企业文化
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400} blur={true}>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.532 2.25c-1.318 0-2.574.481-3.546 1.286a4.85 4.85 0 00-1.98 3.34L6.03 16.5l3.395.702c.48.1.923.337 1.246.654.323.318.555.767.653 1.246l.702 3.395L17.874 18a4.85 4.85 0 003.34-1.98c.805-.972 1.286-2.228 1.286-3.546V6.141c0-2.113-1.568-3.946-3.646-4.216l-1.582-.263a.75.75 0 00-.547.041l-1.833 1.13a25.35 25.35 0 00-1.523.98c-.477.31-.826.758-.98 1.523l-1.13 1.833a.75.75 0 00.041.547l.263 1.582c.27.077.503.209.692.378.189.169.31.399.378.692l.702 3.395-3.395-.702a2.25 2.25 0 01-1.246-.654 2.25 2.25 0 01-.654-1.246L6.75 6.03l-2.405 2.405a3.35 3.35 0 01-2.76 1.099c-1.492 0-2.7-.96-3.073-2.342a3.35 3.35 0 011.099-2.76L6.03 6.75l3.395-.702c.48-.1.923-.337 1.246-.654a2.25 2.25 0 01.654-1.246L10.5 3.22l.263-1.582c.077-.27.209-.503.378-.692a3.646 3.646 0 014.216 0l1.582.263a.75.75 0 00.547-.041l1.833-1.13a25.35 25.35 0 011.523-.98c.477-.31.826-.758.98-1.523l1.13-1.833a.75.75 0 00-.041-.547l-.263-1.582A3.646 3.646 0 0018.39 2.25H12.531z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-center">创新精神</h3>
                <p className="text-gray-600 text-center">
                  鼓励创新思维，不断探索新技术和解决方案
                </p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600} blur={true}>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M11.47 2.47a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.97-6.97-6.97-6.97a.75.75 0 010-1.06z" clipRule="evenodd" />
                    <path fillRule="evenodd" d="M2.47 11.47a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0l7.5 7.5a.75.75 0 11-1.06 1.06l-6.97-6.97-6.97 6.97a.75.75 0 01-1.06 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-center">团队合作</h3>
                <p className="text-gray-600 text-center">
                  强调团队协作，共同成长，相互支持
                </p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={800} blur={true}>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm5.02 13.48a.75.75 0 00-1.06-1.06L10.25 16.44V8.75a.75.75 0 00-1.5 0v7.69l-5.72-5.72a.75.75 0 00-1.06 1.06l6.499 6.5c.293.293.768.293 1.06 0l6.5-6.5z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-center">工作生活平衡</h3>
                <p className="text-gray-600 text-center">
                  重视员工的工作生活平衡，创造健康的工作环境
                </p>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* 公司特色 */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">公司特色</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                我们的独特优势和特色
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400} blur={true}>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">挑战性项目</h3>
                <p className="text-gray-600 mb-4">
                  我们喜欢接受挑战，不断突破自我，为客户提供创新的解决方案
                </p>
                <Link 
                  href="#" 
                  className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors"
                >
                  了解更多项目 <span className="ml-2">→</span>
                </Link>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600} blur={true}>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">充满活力的团队</h3>
                <p className="text-gray-600 mb-4">
                  我们拥有一支年轻、充满活力和创造力的专业团队
                </p>
                <Link 
                  href="#" 
                  className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors"
                >
                  认识我们的团队 <span className="ml-2">→</span>
                </Link>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={800} blur={true}>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 2.748V1h8v1.748l2.09 2.09C19.453 5.196 20 6.44 20 7.801V19a2 2 0 01-2 2H6a2 2 0 01-2-2V7.8C4 6.44 4.546 5.196 5.91 3.838L8 2.748zM7 7.801h10c0 .796-.472 1.496-1.185 1.815l.18.18H16v2.04l-5 5-5-5v-2.65h1.808L8.185 9.616C7.472 9.297 7 8.596 7 7.8V7.801z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">温暖的工作环境</h3>
                <p className="text-gray-600 mb-4">
                  我们创造温馨、舒适的工作环境，让每个人都能发挥最大潜能
                </p>
                <Link 
                  href="#" 
                  className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors"
                >
                  参观我们的办公室 <span className="ml-2">→</span>
                </Link>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      </ClickSpark>
      
      {/* 联系我们 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">加入我们</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                我们正在寻找优秀的人才加入我们的团队
              </p>
              <Link 
                  href="/contact" 
                  style={{ color: 'white', textDecoration: 'none' }}
                  className="inline-block bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300"
                >
                  立即申请 <span className="ml-2">→</span>
                </Link>
            </div>
          </FadeContent>
        </div>
      </section>
      
      {/* 图片预览功能已集成到RollingGallery组件中 */}
    </div>
  );
}