import Link from 'next/link';
import FadeContent from '../components/FadeContent';
import ClickSpark from '../../components/ClickSpark';

/**
 * 企业服务页面
 * 展示公司的业务领域、技术栈和服务流程
 */
export default function CompanyPage() {
  // 业务领域数据
  const businessAreas = [
    {      title: "微信小游戏开发",      description: "提供微信小游戏策划、开发、上线全流程服务，包含休闲、益智、竞技等多种类型游戏制作。",      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <rect x="6" y="11" width="12" height="10" rx="2" ry="2"></rect>              <path d="M15 7V5a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2"></path>              <path d="M9 18v3h6v-3"></path>              <path d="M10 15v3"></path>              <path d="M14 15v3"></path>            </svg>,    },
    {      title: "移动应用开发",      description: "提供iOS和Android原生应用开发，以及跨平台应用解决方案，满足企业多端业务需求。",      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>              <line x1="12" y1="18" x2="12" y2="18"></line>            </svg>,    },
    {      title: "网站建设",      description: "提供企业官网、电商平台、门户网站等各类网站定制开发，打造响应式、高性能的网络平台。",      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <circle cx="12" cy="12" r="10"></circle>              <line x1="2" y1="12" x2="22" y2="12"></line>              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>            </svg>,    },
  ];

  // 技术栈数据
  const technologies = [
    {      title: "前端技术",      description: "使用React、Vue、Angular等主流框架，结合现代CSS技术，打造精美且功能强大的用户界面。",      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>              <line x1="8" y1="21" x2="16" y2="21"></line>              <line x1="12" y1="17" x2="12" y2="21"></line>            </svg>,    },
    {      title: "后端技术",      description: "Node.js、Python、Java等多语言支持，构建高性能、安全可靠的服务端系统和API接口。",      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>              <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>              <line x1="6" y1="6" x2="6.01" y2="6"></line>              <line x1="6" y1="18" x2="6.01" y2="18"></line>            </svg>,    },
    {      title: "移动开发",      description: "React Native、Flutter跨平台开发，以及iOS原生Swift/ObjC、Android原生Kotlin/Java开发。",      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>              <line x1="12" y1="18" x2="12" y2="18"></line>            </svg>,    },
  ];

  // 服务流程数据
  const processSteps = [
    {      title: "需求分析",      description: "深入了解客户业务需求，进行市场调研和竞品分析，制定详细的项目规划和技术方案。",      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>              <polyline points="14 2 14 8 20 8"></polyline>              <line x1="16" y1="13" x2="8" y2="13"></line>              <line x1="16" y1="17" x2="8" y2="17"></line>              <polyline points="10 9 9 9 8 9"></polyline>            </svg>,    },
    {      title: "开发实施",      description: "按照技术方案进行代码开发，采用敏捷开发方法，确保项目按时交付并满足质量要求。",      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <path d="M12 20h9"></path>              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>            </svg>,    },
    {      title: "测试验收",      description: "进行全面的功能测试、性能测试和安全测试，确保产品质量稳定可靠，满足客户需求。",      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">              <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
              <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
            </svg>,
    },
    {
      title: "上线维护",
      description: "产品上线部署，提供持续的技术支持和维护服务，确保系统稳定运行。",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 4 23 10 17 10"></polyline>
              <polyline points="1 20 1 14 7 14"></polyline>
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
            </svg>,
    },
  ];

  // 优势特点
  const advantages = [
    "丰富的行业经验，成熟的解决方案",
    "专业的技术团队，严格的质量控制",
    "个性化定制，满足不同客户需求",
    "完善的售后服务，持续技术支持",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
        <ClickSpark sparkColor="#38bdf8">
      {/* 页面标题 */}
      <div className="bg-gradient-to-r from-sky-200 to-pink-100 text-gray-800 py-16">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0}>
            <h1 className="text-4xl font-bold mb-4">企业服务</h1>
            <p className="text-xl opacity-90">专业的软件开发服务，助力企业数字化转型</p>
          </FadeContent>
        </div>
      </div>

      {/* 业务领域 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">我们的业务领域</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                专注于为客户提供全方位的软件开发服务，从前端到后端，从设计到部署
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessAreas.map((area, index) => (
              <FadeContent 
                key={index} 
                duration={1000} 
                easing="ease-out" 
                initialOpacity={0} 
                delay={400 + index * 200} 
                blur={true}
              >
                <div 
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                >
                  <div className="mb-6 text-primary">{area.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                  <p className="text-gray-600 mb-4">{area.description}</p>
                  <Link 
                    href="#" 
                    className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors"
                  >
                    了解更多 <span className="ml-2">→</span>
                  </Link>
                </div>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      {/* 技术栈 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">我们的技术栈</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                采用业界领先的技术和框架，确保项目高质量交付
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <FadeContent 
                key={index} 
                duration={1000} 
                easing="ease-out" 
                initialOpacity={0} 
                delay={400 + index * 200} 
                blur={true}
              >
                <div 
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center mb-6 text-primary">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                      {tech.icon}
                    </div>
                    <h3 className="text-xl font-semibold">{tech.title}</h3>
                  </div>
                  <p className="text-gray-600">{tech.description}</p>
                </div>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      {/* 服务流程 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">我们的服务流程</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                规范的服务流程，确保项目按时、高质量交付
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <FadeContent 
                key={index} 
                duration={1000} 
                easing="ease-out" 
                initialOpacity={0} 
                delay={400 + index * 200} 
                blur={true}
              >
                <div 
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                >
                  <div className="flex items-center mb-4 text-primary">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                      {step.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      {/* 我们的优势 */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200}>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">我们的优势</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                选择我们，为您的项目提供全方位保障
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {advantages.map((advantage, index) => (
              <FadeContent 
                key={index} 
                duration={1000} 
                easing="ease-out" 
                initialOpacity={0} 
                delay={400 + index * 200} 
                blur={true}
              >
                <div className="flex items-start">
                  <div className="text-green-500 mr-3 mt-1">
                    <span className="text-xl">✓</span>
                  </div>
                  <p className="text-gray-700">{advantage}</p>
                </div>
              </FadeContent>
            ))}
          </div>


          <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600}>
            <div className="mt-12 text-center">
              <Link 
                href="/contact" 
                style={{ color: 'white', textDecoration: 'none' }}
                className="inline-block bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300"
              >
                联系我们 <span className="ml-2">→</span>
              </Link>
              {/* <Link href="/contact" style={{ color: 'white', textDecoration: 'none' }} className="px-8 py-4 bg-primary rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 text-lg">
                <span style={{ color: 'white' }}>联系我们</span> <span style={{ color: 'white' }}>→</span>
              </Link> */}
            </div>
          </FadeContent>
          
        </div>
      </section>
        </ClickSpark>
    </div>
  );
}