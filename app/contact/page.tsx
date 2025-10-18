'use client';
import { useState } from 'react';
import FadeContent from '../components/FadeContent';
import ClickSpark from '../../components/ClickSpark';


/**
 * 联系我们页面
 * 功能：展示公司联系方式，提供在线留言表单
 */
export default function ContactPage() {
  // 表单状态管理
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 处理表单输入变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 处理表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 模拟表单提交
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // 重置表单
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  return (
        <ClickSpark sparkColor="#38bdf8">
      {/* 页面标题 */}
      <div className="bg-primary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">联系我们</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              如果您有任何问题或合作意向，请随时与我们联系
            </p>
          </FadeContent>
        </div>
      </div>

      {/* 联系信息和表单 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* 联系信息 */}
            <div>
              <h2 className="text-3xl font-bold mb-8">联系信息</h2>
              
              <div className="space-y-6">
                {/* 地址 */}
              <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={300} blur={true}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">公司地址</h3>
                    <p className="text-gray-600">杭州钱塘区普洛斯钱塘自贸中心A幢703</p>
                  </div>
                </div>
              </FadeContent>
                
                {/* 电话 */}
              <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400} blur={true}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M1.5 8.67v8.66a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.469a3 3 0 01-3.144 0L1.5 8.67z" />
                      <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">联系电话</h3>
                    <p className="text-gray-600">0571-88888888</p>
                  </div>
                </div>
              </FadeContent>
                
                {/* 邮箱 */}
              <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={500} blur={true}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.017-3.714v-2.155z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">电子邮箱</h3>
                    <p className="text-gray-600">contact@muxi-tech.com</p>
                  </div>
                </div>
              </FadeContent>
                
                {/* 工作时间 */}
              <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600} blur={true}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0 2C5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12-5.373 12-12 12z" />
                      <path d="M12 6v6l4.5 2.25" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">工作时间</h3>
                    <p className="text-gray-600">周一至周五: 9:00 - 18:00</p>
                    <p className="text-gray-600 mt-1">周末休息</p>
                  </div>
                </div>
              </FadeContent>
              </div>
              
              {/* 社交媒体部分已移除 */}
              
              {/* 地图占位 */}
              <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={800} blur={true}>
                <div className="mt-12 bg-gray-100 rounded-xl overflow-hidden h-80 flex items-center justify-center">
                  <div className="text-center p-8">
                    <p className="text-gray-500">地图加载中...</p>
                    <p className="text-sm text-gray-400 mt-2">高德地图</p>
                  </div>
                </div>
              </FadeContent>
            </div>
            
            {/* 联系表单 */}
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200} blur={true}>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-bold mb-4">发送消息</h2>
                  <p className="text-gray-600">
                    请填写以下表单，我们会尽快回复您的咨询
                  </p>
                </div>
              
              {isSubmitted ? (
                // 提交成功提示
                <FadeContent duration={1000} easing="ease-out" initialOpacity={0}>
                  <div className="py-16 text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10 text-green-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 01-1.06 0L7.72 13.06a.75.75 0 011.06-1.06L12 15.69l4.22-4.22a.75.75 0 011.06 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">提交成功！</h3>
                    <p className="text-gray-600 mb-8">
                      感谢您的留言，我们会尽快与您联系
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors flex items-center gap-2 mx-auto"
                    >
                      <span>发送新消息</span> <span>→</span>
                    </button>
                  </div>
                </FadeContent>
              ) : (
                // 联系表单
                <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={300}>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* 姓名 */}
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          姓名 *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                          placeholder="请输入您的姓名"
                        />
                      </div>
                      
                      {/* 邮箱 */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          邮箱 *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                          placeholder="请输入您的邮箱"
                        />
                      </div>
                    </div>
                    
                    {/* 主题 */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        主题 *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                        placeholder="请输入咨询主题"
                      />
                    </div>
                    
                    {/* 消息 */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        留言内容 *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors resize-none"
                        placeholder="请详细描述您的咨询内容..."
                      ></textarea>
                    </div>
                    
                    {/* 提交按钮 */}
                    <div>
                      <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  {isSubmitting ? (
                    <span>发送中...</span>
                  ) : (
                    <span>发送留言</span>
                  )}
                      </button>
                    </div>
                  </form>
                </FadeContent>
              )}
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* 常见问题 */}
      <section className="py-16 bg-light-bg">
        <div className="container mx-auto px-4">
          <FadeContent duration={1000} easing="ease-out" initialOpacity={0}>
            <h2 className="text-3xl font-bold mb-12 text-center">常见问题</h2>
          </FadeContent>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={200} blur>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold mb-3">如何预约产品演示？</h3>
                <p className="text-gray-600">
                  您可以通过本页面的联系表单提交预约申请，或直接拨打我们的客服电话，我们将安排专业人员为您提供产品演示。
                </p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={400} blur>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold mb-3">贵公司的服务区域有哪些？</h3>
                <p className="text-gray-600">
                  我们提供全国范围的服务支持，在杭州、上海、北京、广州、深圳等主要城市均设有服务中心，可为客户提供本地化的技术支持。
                </p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={600} blur>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold mb-3">产品的交付周期是多久？</h3>
                <p className="text-gray-600">
                  标准产品通常在订单确认后7-15个工作日内完成交付，定制化解决方案根据项目复杂度不同，交付周期一般为30-90个工作日。
                </p>
              </div>
            </FadeContent>
            
            <FadeContent duration={1000} easing="ease-out" initialOpacity={0} delay={800} blur>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold mb-3">提供哪些售后服务？</h3>
                <p className="text-gray-600">
                  我们提供7×24小时技术支持热线、远程协助、定期维护保养、系统升级等全方位售后服务，确保客户系统稳定运行。
                </p>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>
        </ClickSpark>
  );
}