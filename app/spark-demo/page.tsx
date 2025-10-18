import React from 'react';
import ClickSpark from '../../components/ClickSpark';
import FadeContent from '../components/FadeContent';

export default function SparkDemo() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">点击火花效果演示</h1>
        </FadeContent>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* 示例1：默认红色火花 */}
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400} blur={true}>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <h2 className="text-xl font-semibold mb-6 text-gray-800">默认红色火花</h2>
              <ClickSpark>
                <button className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                  点击我
                </button>
              </ClickSpark>
              <p className="mt-4 text-gray-500 text-sm">默认红色火花效果</p>
            </div>
          </FadeContent>

          {/* 示例2：蓝色火花 */}
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600} blur={true}>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <h2 className="text-xl font-semibold mb-6 text-gray-800">蓝色火花</h2>
              <ClickSpark sparkColor="#3b82f6">
                <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                  点击我
                </button>
              </ClickSpark>
              <p className="mt-4 text-gray-500 text-sm">自定义蓝色火花</p>
            </div>
          </FadeContent>

          {/* 示例3：绿色火花，更多数量 */}
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={800} blur={true}>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <h2 className="text-xl font-semibold mb-6 text-gray-800">绿色火花，更多数量</h2>
              <ClickSpark sparkColor="#10b981" sparkCount={16}>
                <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                  点击我
                </button>
              </ClickSpark>
              <p className="mt-4 text-gray-500 text-sm">16个火花粒子</p>
            </div>
          </FadeContent>

          {/* 示例4：紫色火花，更大尺寸 */}
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={1000} blur={true}>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <h2 className="text-xl font-semibold mb-6 text-gray-800">紫色火花，更大尺寸</h2>
              <ClickSpark sparkColor="#8b5cf6" sparkSize={12} sparkRadius={60}>
                <button className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                  点击我
                </button>
              </ClickSpark>
              <p className="mt-4 text-gray-500 text-sm">更大尺寸和范围的火花效果</p>
            </div>
          </FadeContent>
        </div>

        {/* 实际应用示例 */}
        <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={1200}>
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-10 rounded-xl shadow-xl text-center">
            <h2 className="text-2xl font-bold mb-8 text-white">实际应用示例</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ClickSpark sparkColor="#ffffff" sparkSize={6} extraScale={2}>
                <div className="bg-white/20 backdrop-blur-sm p-6 rounded-lg cursor-pointer transition-transform duration-300 hover:scale-105">
                  <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                  </div>
                  <h3 className="text-white text-lg font-semibold">产品展示</h3>
                </div>
              </ClickSpark>
              <ClickSpark sparkColor="#ffffff" sparkSize={6} extraScale={2}>
                <div className="bg-white/20 backdrop-blur-sm p-6 rounded-lg cursor-pointer transition-transform duration-300 hover:scale-105">
                  <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </div>
                  <h3 className="text-white text-lg font-semibold">用户交互</h3>
                </div>
              </ClickSpark>
              <ClickSpark sparkColor="#ffffff" sparkSize={6} extraScale={2}>
                <div className="bg-white/20 backdrop-blur-sm p-6 rounded-lg cursor-pointer transition-transform duration-300 hover:scale-105">
                  <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <h3 className="text-white text-lg font-semibold">营销活动</h3>
                </div>
              </ClickSpark>
            </div>
          </div>
        </FadeContent>
      </div>
    </div>
  );
}