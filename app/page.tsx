import Link from 'next/link';
import ShinyText from './components/ShinyText';
import FadeContent from './components/FadeContent';
import ClickSpark from '../components/ClickSpark';
import RollingGallery from '../components/RollingGallery';


/**
 * 首页组件
 * 功能：展示公司的核心业务、特色和价值观
 */
export default function Home() {
  return (
    <>
      {/* 点击火花效果组件，包裹整个页面内容 */}
      <ClickSpark 
        sparkColor="#38bdf8" 
        sparkSize={4} 
        sparkCount={12} 
        duration={600} 
      >
      {/* Hero区域 */}
      <section className="bg-gradient-to-r from-sky-200 to-pink-100 text-gray-800 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0}>
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-purple-800">
                  创新科技解决方案<br />
                  <span className="text-indigo-600">助力企业数字化转型</span>
                </h1>
                <p className="text-xl opacity-90">
                  我们提供专业的网站开发、应用程序设计和数字营销服务，让您的业务蓬勃发展
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-opacity-90 transition-colors flex items-center gap-2">
                    <ShinyText text="联系我们" /> <span>→</span>
                  </Link>
                  <Link href="/company" className="px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-opacity-90 transition-colors flex items-center gap-2">
                    <ShinyText text="了解更多" /> <span>→</span>
                  </Link>
                </div>
              </div>
            </FadeContent>
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={300} blur={true}>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg transform rotate-2 hover:rotate-0 transition-transform">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/20 p-4 rounded-xl">
                      <div className="w-12 h-12 bg-white/30 rounded-lg flex items-center justify-center mb-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="6" y="11" width="12" height="10" rx="2" ry="2"></rect>
                          <path d="M15 7V5a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2"></path>
                          <path d="M9 18v3h6v-3"></path>
                          <path d="M10 15v3"></path>
                          <path d="M14 15v3"></path>
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold">小游戏开发</h3>
                    </div>
                    <div className="bg-white/20 p-4 rounded-xl">
                      <div className="w-12 h-12 bg-white/30 rounded-lg flex items-center justify-center mb-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                          <line x1="12" y1="18" x2="12" y2="18"></line>
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold">应用程序开发</h3>
                    </div>
                    <div className="bg-white/20 p-4 rounded-xl">
                      <div className="w-12 h-12 bg-white/30 rounded-lg flex items-center justify-center mb-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="2" y1="12" x2="22" y2="12"></line>
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold">网站建设</h3>
                    </div>
                    <div className="bg-white/20 p-4 rounded-xl">
                      <div className="w-12 h-12 bg-white/30 rounded-lg flex items-center justify-center mb-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                          <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold">技术咨询</h3>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-pink-200 p-4 rounded-xl hidden md:block">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M8 12l4-4 4 4M8 16l4 0 0-4"></path>
                      </svg>
                  </div>
                </div>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* 服务展示 */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">我们的服务</h2>
              <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
              <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                我们提供全方位的数字技术服务，从网站建设到移动应用开发，为客户创造价值
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400} blur={true}>
              {/* 服务1 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                      <rect x="6" y="11" width="12" height="10" rx="2" ry="2"></rect>
                      <path d="M15 7V5a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2"></path>
                      <path d="M9 18v3h6v-3"></path>
                      <path d="M10 15v3"></path>
                      <path d="M14 15v3"></path>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold">小游戏开发</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  专业的微信小游戏、H5游戏开发，提供从策划、设计到开发的一站式服务
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    快速迭代，高效开发
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    精美的UI设计和流畅的交互体验
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    完善的数据分析和运营支持
                  </li>
                </ul>
                <Link href="/company" className="text-primary font-medium flex items-center gap-1 hover:underline">
                  了解更多 <span>→</span>
                </Link>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600} blur={true}>
              {/* 服务2 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                      <line x1="12" y1="18" x2="12" y2="18"></line>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold">应用程序开发</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  定制化的移动应用开发，为iOS和Android平台打造高质量的用户体验
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    原生应用开发，性能卓越
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    响应式设计，适配各种设备
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    持续维护和更新支持
                  </li>
                </ul>
                <Link href="/company" className="text-primary font-medium flex items-center gap-1 hover:underline">
                  了解更多 <span>→</span>
                </Link>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={800} blur={true}>
              {/* 服务3 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="2" y1="12" x2="22" y2="12"></line>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold">网站建设</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  现代化企业网站的设计与开发，响应式布局，提供极佳的用户体验与功能
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    精美的视觉设计和交互体验
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    搜索引擎优化，提升网站曝光
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <span className="text-primary flex-shrink-0">✓</span>
                    安全可靠，易于维护
                  </li>
                </ul>
                <Link href="/company" className="text-primary font-medium flex items-center gap-1 hover:underline">
                  了解更多 <span>→</span>
                </Link>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* 公司环境展示部分已移除 */}

      {/* 公司介绍 */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">关于我们</h2>
                <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
                <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                  我们是一支充满活力的团队，专注于为客户提供创新的技术解决方案
                </p>
              </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400} blur={true}>
              {/* 特色1 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                    <rect x="6" y="11" width="12" height="10" rx="2" ry="2"></rect>
                    <path d="M15 7V5a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2"></path>
                    <path d="M9 18v3h6v-3"></path>
                    <path d="M10 15v3"></path>
                    <path d="M14 15v3"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">挑战性项目</h3>
                <p className="text-gray-600">
                  我们热衷于接受挑战，不断突破技术边界，为客户创造超出预期的价值
                </p>
              </div>
            </FadeContent>

            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600} blur={true}>
              {/* 特色2 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">充满活力的团队</h3>
                <p className="text-gray-600">
                  我们拥有一支年轻、专业、充满激情的团队，注重协作与创新, 为客户提供定制化的解决方案
                </p>
              </div>
            </FadeContent>

            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={800} blur={true}>
              {/* 特色3 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                    <path d="M17 8h1a4 4 0 0 1 0 8h-1"></path>
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"></path>
                    <line x1="6" y1="1" x2="6" y2="4"></line>
                    <line x1="10" y1="1" x2="10" y2="4"></line>
                    <line x1="14" y1="1" x2="14" y2="4"></line>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">温暖的工作环境</h3>
                <p className="text-gray-600">
                  我们营造开放、包容的企业文化，让每位员工都能充分发挥自己的才华
                </p>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* 加入我们 */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">加入我们</h2>
                <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  加入我们的团队，一起创造令人兴奋的产品和服务，共同成长
                </p>
              </div>
          </FadeContent>

          <div className="flex justify-center">
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={500}>
              <Link href="/contact" style={{ color: 'white', textDecoration: 'none' }} className="px-8 py-4 bg-primary rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 text-lg">
                <span style={{ color: 'white' }}>联系我们</span> <span style={{ color: 'white' }}>→</span>
              </Link>
            </FadeContent>
          </div>
        </div>
      </section>
      </ClickSpark>
    </>
  );
}
