import Link from 'next/link';
import Logo from './Logo';

/**
 * 页脚组件
 * 功能：显示公司联系信息、导航链接和社交媒体链接
 */
export default function Footer() {
  return (
    <footer className="bg-dark-bg text-white py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" style={{ display: 'grid' }}>
          {/* 公司信息 */}
          <div className="col-span-1 md:col-span-1">
            <div className="mb-2">
              <Logo />
            </div>
            <p className="text-gray-400 mb-2">
              专注于为企业提供高质量的技术服务和解决方案
            </p>
            {/* <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Github">
                <span className="text-xl">⚙️</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Linkedin">
                <span className="text-xl">in</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <span className="text-xl">X</span>
              </a>
            </div> */}
          </div>

          {/* 快速链接 */}
          <div className="col-span-1">
            <h3 className="text-base font-semibold mb-2">快速链接</h3>
            <ul className="space-y-1">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">首页</Link></li>
              <li><Link href="/company" className="text-gray-400 hover:text-white transition-colors">公司业务</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">关于我们</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">联系我们</Link></li>
            </ul>
          </div>

          {/* 联系我们 */}
          <div className="col-span-1">
            <h3 className="text-base font-semibold mb-2">联系我们</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 mt-1 flex-shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span className="text-gray-400">地址: 杭州钱塘区普洛斯钱塘自贸中心A幢703</span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 flex-shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span className="text-gray-400">电话: 0571-12345678</span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 flex-shrink-0">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span className="text-gray-400">邮箱: info@muxitech.com</span>
              </li>
            </ul>
          </div>

          {/* 订阅 */}
          <div className="col-span-1">
            <h3 className="text-base font-semibold mb-2">订阅我们</h3>
            <p className="text-gray-400 mb-2">订阅我们的通讯，获取最新动态</p>
            <div className="flex">
              <input
                type="email"
                placeholder="请输入您的邮箱"
                className="px-4 py-2 w-full rounded-l-lg bg-gray-800 border-none focus:outline-none focus:ring-2 focus:ring-primary text-white"
              />
              <button className="px-4 py-2 bg-primary text-white rounded-r-lg hover:bg-primary/90 transition-colors">
                订阅
              </button>
            </div>
          </div>
        </div>

        {/* 版权信息 */}
        <div className="border-t border-gray-800 mt-6 pt-3 text-center text-gray-500">
          <p>© {new Date().getFullYear()} MuxiTech. 保留所有权利</p>
        </div>
      </div>
    </footer>
  );
}