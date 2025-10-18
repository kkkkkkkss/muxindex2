/**
 * 网站常用类型定义
 */

// 导航链接类型
export interface NavLink {
  href: string;
  label: string;
}

// 服务类型
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

// 团队成员类型
export interface TeamMember {
  id: number;
  name: string;
  position: string;
  avatar: string;
  bio: string;
}

// 项目类型
export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

// 联系表单类型
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// 消息响应类型
export interface MessageResponse {
  success: boolean;
  message: string;
}