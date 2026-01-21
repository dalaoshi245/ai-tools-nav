// AI工具数据类型定义
export interface AITool {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  category: Category;
  tags: string[];
  logo: string;
  website: string;
  pricing: PricingType;
  pricingDetails: string;
  features: string[];
  pros: string[];
  cons: string[];
  tutorial: string;
  rating: number;
  views: number;
  isFeatured: boolean;
  isNew: boolean;
  createdAt: string;
  updatedAt: string;
}

export type Category = 
  | 'text' 
  | 'image' 
  | 'audio' 
  | 'video' 
  | 'code' 
  | 'education' 
  | 'business' 
  | 'writing'
  | 'research';

export type PricingType = 'free' | 'freemium' | 'paid' | 'enterprise';

export interface CategoryInfo {
  id: Category;
  name: string;
  nameEn: string;
  description: string;
  icon: string;
  color: string;
  count?: number;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: Author;
  relatedTools: string[]; // tool ids
  category: ArticleCategory;
  tags: string[];
  views: number;
  likes: number;
  publishedAt: string;
  updatedAt: string;
}

export type ArticleCategory = 'review' | 'tutorial' | 'analysis' | 'news' | 'comparison';

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  bilibiliUrl?: string;
  socialLinks?: {
    bilibili?: string;
    weibo?: string;
    zhihu?: string;
  };
}

export interface SiteStats {
  totalTools: number;
  totalArticles: number;
  totalViews: number;
  totalCategories: number;
}

// 分类配置
export const categories: CategoryInfo[] = [
  {
    id: 'text',
    name: '文本生成',
    nameEn: 'Text Generation',
    description: '智能对话、文案写作、内容创作',
    icon: 'MessageSquare',
    color: 'cat-text',
  },
  {
    id: 'image',
    name: '图像处理',
    nameEn: 'Image Processing',
    description: 'AI绘画、图像编辑、设计工具',
    icon: 'Image',
    color: 'cat-image',
  },
  {
    id: 'audio',
    name: '音频处理',
    nameEn: 'Audio Processing',
    description: '语音合成、音乐生成、音频编辑',
    icon: 'Music',
    color: 'cat-audio',
  },
  {
    id: 'video',
    name: '视频创作',
    nameEn: 'Video Creation',
    description: '视频生成、剪辑、特效制作',
    icon: 'Video',
    color: 'cat-audio',
  },
  {
    id: 'code',
    name: '编程辅助',
    nameEn: 'Coding Assistant',
    description: '代码生成、调试、开发工具',
    icon: 'Code',
    color: 'cat-code',
  },
  {
    id: 'education',
    name: '教育学习',
    nameEn: 'Education',
    description: '智能辅导、学习助手、知识问答',
    icon: 'GraduationCap',
    color: 'cat-edu',
  },
  {
    id: 'business',
    name: '商业办公',
    nameEn: 'Business',
    description: '数据分析、自动化、效率工具',
    icon: 'Briefcase',
    color: 'cat-business',
  },
  {
    id: 'writing',
    name: '写作助手',
    nameEn: 'Writing Assistant',
    description: '论文写作、润色、翻译工具',
    icon: 'PenTool',
    color: 'cat-writing',
  },
  {
    id: 'research',
    name: '科研工具',
    nameEn: 'Research Tools',
    description: '文献检索、数据分析、学术助手',
    icon: 'Search',
    color: 'cat-research',
  },
];

// 价格类型配置
export const pricingTypes: { id: PricingType; name: string; color: string }[] = [
  { id: 'free', name: '免费', color: 'bg-green-500/20 text-green-400' },
  { id: 'freemium', name: '免费增值', color: 'bg-blue-500/20 text-blue-400' },
  { id: 'paid', name: '付费', color: 'bg-orange-500/20 text-orange-400' },
  { id: 'enterprise', name: '企业版', color: 'bg-purple-500/20 text-purple-400' },
];

// 文章分类配置
export const articleCategories: { id: ArticleCategory; name: string }[] = [
  { id: 'review', name: '深度评测' },
  { id: 'tutorial', name: '使用教程' },
  { id: 'analysis', name: '行业分析' },
  { id: 'news', name: '资讯动态' },
  { id: 'comparison', name: '横向对比' },
];
