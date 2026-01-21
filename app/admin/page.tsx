"use client";

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth, withAuth } from '@/lib/auth';
import { SearchInput, Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  aiTools as initialTools, 
  articles as initialArticles, 
  getSiteStats,
  getCategoryStats,
} from '@/lib/data';
import { categories, pricingTypes, articleCategories, AITool, Article, Category, PricingType } from '@/lib/types';
import {
  Sparkles,
  LayoutDashboard,
  Wrench,
  FileText,
  BarChart3,
  Settings,
  Plus,
  Edit,
  Trash2,
  Eye,
  ExternalLink,
  ArrowLeft,
  Save,
  X,
  TrendingUp,
  Users,
  Layers,
  Star,
  MessageSquare,
  Image,
  Music,
  Video,
  Code,
  GraduationCap,
  Briefcase,
  PenTool,
  Search,
  LogOut
} from 'lucide-react';

// Icon mapping
const iconMap: Record<string, React.ElementType> = {
  MessageSquare, Image, Music, Video, Code, GraduationCap, Briefcase, PenTool, Search,
};

// Simple toast notification
function useToast() {
  const [toast, setToast] = React.useState<{ message: string; type: 'success' | 'error' } | null>(null);
  
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const ToastComponent = () => toast && (
    <div className={cn(
      "fixed bottom-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg animate-slide-in-right",
      toast.type === 'success' ? "bg-green-500/90 text-white" : "bg-red-500/90 text-white"
    )}>
      {toast.message}
    </div>
  );

  return { showToast, ToastComponent };
}

function AdminPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [tools, setTools] = React.useState<AITool[]>(initialTools);
  const [articles, setArticles] = React.useState<Article[]>(initialArticles);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [editingTool, setEditingTool] = React.useState<AITool | null>(null);
  const [editingArticle, setEditingArticle] = React.useState<Article | null>(null);
  const [isNewTool, setIsNewTool] = React.useState(false);
  const [isNewArticle, setIsNewArticle] = React.useState(false);
  
  const { showToast, ToastComponent } = useToast();
  
  const stats = getSiteStats();
  const categoryStats = getCategoryStats();

  // Filter tools/articles based on search
  const filteredTools = tools.filter(tool => 
    tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle tool save
  const handleSaveTool = (tool: AITool) => {
    if (isNewTool) {
      setTools([...tools, { ...tool, id: `tool-${Date.now()}` }]);
      showToast('工具添加成功！');
    } else {
      setTools(tools.map(t => t.id === tool.id ? tool : t));
      showToast('工具更新成功！');
    }
    setEditingTool(null);
    setIsNewTool(false);
  };

  // Handle tool delete
  const handleDeleteTool = (id: string) => {
    if (confirm('确定要删除这个工具吗？')) {
      setTools(tools.filter(t => t.id !== id));
      showToast('工具已删除');
    }
  };

  // Handle article save
  const handleSaveArticle = (article: Article) => {
    if (isNewArticle) {
      setArticles([...articles, { ...article, id: `article-${Date.now()}` }]);
      showToast('文章发布成功！');
    } else {
      setArticles(articles.map(a => a.id === article.id ? article : a));
      showToast('文章更新成功！');
    }
    setEditingArticle(null);
    setIsNewArticle(false);
  };

  // Handle article delete
  const handleDeleteArticle = (id: string) => {
    if (confirm('确定要删除这篇文章吗？')) {
      setArticles(articles.filter(a => a.id !== id));
      showToast('文章已删除');
    }
  };

  // Create new tool template
  const createNewTool = (): AITool => ({
    id: '',
    name: '',
    slug: '',
    description: '',
    longDescription: '',
    category: 'text',
    tags: [],
    logo: '',
    website: '',
    pricing: 'free',
    pricingDetails: '',
    features: [],
    pros: [],
    cons: [],
    tutorial: '',
    rating: 4.5,
    views: 0,
    isFeatured: false,
    isNew: true,
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0],
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">管理后台</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              欢迎，{user?.username}
            </span>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="w-4 h-4 mr-1" />
              退出登录
            </Button>
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-1" />
                返回前台
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-64 flex-shrink-0">
            <nav className="space-y-1 sticky top-24">
              {[
                { id: 'dashboard', icon: LayoutDashboard, label: '数据概览' },
                { id: 'tools', icon: Wrench, label: '工具管理' },
                { id: 'articles', icon: FileText, label: '文章管理' },
                { id: 'stats', icon: BarChart3, label: '访问统计' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left",
                    activeTab === item.id 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-bold mb-2">数据概览</h1>
                  <p className="text-muted-foreground">查看网站整体运营数据</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { icon: Wrench, label: '工具总数', value: tools.length, color: 'text-primary' },
                    { icon: FileText, label: '文章数量', value: articles.length, color: 'text-secondary' },
                    { icon: Eye, label: '总浏览量', value: `${(stats.totalViews / 1000).toFixed(0)}k`, color: 'text-green-400' },
                    { icon: Star, label: '精选工具', value: tools.filter(t => t.isFeatured).length, color: 'text-yellow-400' },
                  ].map((stat, index) => (
                    <Card key={index} className="gradient-border">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold">{stat.value}</p>
                          </div>
                          <div className={cn("w-12 h-12 rounded-xl bg-muted flex items-center justify-center", stat.color)}>
                            <stat.icon className="w-6 h-6" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Category Distribution */}
                <Card className="gradient-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Layers className="w-5 h-5 text-primary" />
                      分类分布
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      {categories.map((category) => {
                        const Icon = iconMap[category.icon] || MessageSquare;
                        const count = categoryStats[category.id] || 0;
                        return (
                          <div key={category.id} className="p-3 rounded-lg bg-muted/50 text-center">
                            <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
                            <p className="text-sm font-medium">{category.name}</p>
                            <p className="text-2xl font-bold mt-1">{count}</p>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Tools */}
                <Card className="gradient-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      最近添加
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {tools.slice(0, 5).map((tool) => (
                        <div key={tool.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                              <Wrench className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{tool.name}</p>
                              <p className="text-xs text-muted-foreground">{categories.find(c => c.id === tool.category)?.name}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Eye className="w-4 h-4" />
                            {tool.views}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Tools Tab */}
            {activeTab === 'tools' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold mb-2">工具管理</h1>
                    <p className="text-muted-foreground">管理AI工具列表，添加、编辑或删除工具</p>
                  </div>
                  <Button 
                    variant="gradient"
                    onClick={() => {
                      setEditingTool(createNewTool());
                      setIsNewTool(true);
                    }}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    添加工具
                  </Button>
                </div>

                <div className="flex items-center gap-4">
                  <SearchInput
                    placeholder="搜索工具..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onClear={() => setSearchQuery('')}
                    className="max-w-sm"
                  />
                  <Badge variant="ghost">{filteredTools.length} 个工具</Badge>
                </div>

                <Card className="gradient-border">
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left p-4 font-medium text-muted-foreground">工具名称</th>
                            <th className="text-left p-4 font-medium text-muted-foreground">分类</th>
                            <th className="text-left p-4 font-medium text-muted-foreground">价格</th>
                            <th className="text-left p-4 font-medium text-muted-foreground">状态</th>
                            <th className="text-left p-4 font-medium text-muted-foreground">浏览量</th>
                            <th className="text-right p-4 font-medium text-muted-foreground">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredTools.map((tool) => (
                            <tr key={tool.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                              <td className="p-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                                    {(() => {
                                      const cat = categories.find(c => c.id === tool.category);
                                      const Icon = cat ? iconMap[cat.icon] : Wrench;
                                      return <Icon className="w-5 h-5 text-primary" />;
                                    })()}
                                  </div>
                                  <div>
                                    <p className="font-medium">{tool.name}</p>
                                    <p className="text-xs text-muted-foreground truncate max-w-[200px]">{tool.description}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-4">
                                <Badge variant="outline">{categories.find(c => c.id === tool.category)?.name}</Badge>
                              </td>
                              <td className="p-4">
                                <Badge className={pricingTypes.find(p => p.id === tool.pricing)?.color}>
                                  {pricingTypes.find(p => p.id === tool.pricing)?.name}
                                </Badge>
                              </td>
                              <td className="p-4">
                                <div className="flex items-center gap-2">
                                  {tool.isFeatured && <Badge variant="premium">精选</Badge>}
                                  {tool.isNew && <Badge variant="info">新上线</Badge>}
                                  {!tool.isFeatured && !tool.isNew && <span className="text-muted-foreground text-sm">-</span>}
                                </div>
                              </td>
                              <td className="p-4 text-muted-foreground">
                                {tool.views.toLocaleString()}
                              </td>
                              <td className="p-4">
                                <div className="flex items-center justify-end gap-2">
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={() => window.open(tool.website, '_blank')}
                                  >
                                    <ExternalLink className="w-4 h-4" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={() => {
                                      setEditingTool(tool);
                                      setIsNewTool(false);
                                    }}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    className="text-destructive hover:text-destructive"
                                    onClick={() => handleDeleteTool(tool.id)}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Articles Tab */}
            {activeTab === 'articles' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold mb-2">文章管理</h1>
                    <p className="text-muted-foreground">管理博主文章，发布评测、教程等内容</p>
                  </div>
                  <Button variant="gradient">
                    <Plus className="w-4 h-4 mr-1" />
                    发布文章
                  </Button>
                </div>

                <div className="flex items-center gap-4">
                  <SearchInput
                    placeholder="搜索文章..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onClear={() => setSearchQuery('')}
                    className="max-w-sm"
                  />
                  <Badge variant="ghost">{filteredArticles.length} 篇文章</Badge>
                </div>

                <div className="grid gap-4">
                  {filteredArticles.map((article) => (
                    <Card key={article.id} className="gradient-border hover:glow-sm transition-all">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="premium">{articleCategories.find(c => c.id === article.category)?.name}</Badge>
                              {article.tags.slice(0, 2).map((tag, i) => (
                                <Badge key={i} variant="ghost">{tag}</Badge>
                              ))}
                            </div>
                            <h3 className="font-semibold text-lg mb-2">{article.title}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{article.excerpt}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{article.author.name}</span>
                              <span>{article.publishedAt}</span>
                              <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{article.views}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              className="text-destructive hover:text-destructive"
                              onClick={() => handleDeleteArticle(article.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Stats Tab */}
            {activeTab === 'stats' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-bold mb-2">访问统计</h1>
                  <p className="text-muted-foreground">查看网站访问数据和用户行为分析</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="gradient-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                          <Eye className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">今日访问</p>
                          <p className="text-2xl font-bold">2,847</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="gradient-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                          <Users className="w-6 h-6 text-green-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">独立访客</p>
                          <p className="text-2xl font-bold">1,523</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="gradient-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">工具点击</p>
                          <p className="text-2xl font-bold">856</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Top Tools */}
                <Card className="gradient-border">
                  <CardHeader>
                    <CardTitle>热门工具 Top 10</CardTitle>
                    <CardDescription>按浏览量排序</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[...tools].sort((a, b) => b.views - a.views).slice(0, 10).map((tool, index) => (
                        <div key={tool.id} className="flex items-center gap-4">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm",
                            index < 3 ? "bg-gradient-to-br from-primary to-secondary text-primary-foreground" : "bg-muted text-muted-foreground"
                          )}>
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{tool.name}</p>
                          </div>
                          <div className="text-muted-foreground flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {tool.views.toLocaleString()}
                          </div>
                          <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                              style={{ width: `${(tool.views / tools[0]?.views || 1) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Tool Edit Dialog */}
      <Dialog open={!!editingTool} onOpenChange={() => { setEditingTool(null); setIsNewTool(false); }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isNewTool ? '添加新工具' : '编辑工具'}</DialogTitle>
            <DialogDescription>
              {isNewTool ? '填写工具信息以添加到导航' : '修改工具信息'}
            </DialogDescription>
          </DialogHeader>
          {editingTool && (
            <ToolEditForm 
              tool={editingTool}
              onSave={handleSaveTool}
              onCancel={() => { setEditingTool(null); setIsNewTool(false); }}
            />
          )}
        </DialogContent>
      </Dialog>

      <ToastComponent />
    </div>
  );
}

// Tool Edit Form Component
interface ToolEditFormProps {
  tool: AITool;
  onSave: (tool: AITool) => void;
  onCancel: () => void;
}

function ToolEditForm({ tool, onSave, onCancel }: ToolEditFormProps) {
  const [formData, setFormData] = React.useState<AITool>(tool);
  const [tagsInput, setTagsInput] = React.useState(tool.tags.join(', '));
  const [featuresInput, setFeaturesInput] = React.useState(tool.features.join('\n'));
  const [prosInput, setProsInput] = React.useState(tool.pros.join('\n'));
  const [consInput, setConsInput] = React.useState(tool.cons.join('\n'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      tags: tagsInput.split(',').map(t => t.trim()).filter(Boolean),
      features: featuresInput.split('\n').map(f => f.trim()).filter(Boolean),
      pros: prosInput.split('\n').map(p => p.trim()).filter(Boolean),
      cons: consInput.split('\n').map(c => c.trim()).filter(Boolean),
      slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
      updatedAt: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-1.5 block">工具名称 *</label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">官方网站 *</label>
          <Input
            value={formData.website}
            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            required
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">简短描述 *</label>
        <Input
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">详细介绍</label>
        <textarea
          className="w-full h-24 rounded-xl border border-border bg-input px-4 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          value={formData.longDescription}
          onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-1.5 block">分类 *</label>
          <select
            className="w-full h-11 rounded-xl border border-border bg-input px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">价格类型 *</label>
          <select
            className="w-full h-11 rounded-xl border border-border bg-input px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            value={formData.pricing}
            onChange={(e) => setFormData({ ...formData, pricing: e.target.value as PricingType })}
          >
            {pricingTypes.map((type) => (
              <option key={type.id} value={type.id}>{type.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">价格详情</label>
        <Input
          value={formData.pricingDetails}
          onChange={(e) => setFormData({ ...formData, pricingDetails: e.target.value })}
          placeholder="如：免费版基础功能，Pro版$20/月"
        />
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">标签（用逗号分隔）</label>
        <Input
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          placeholder="AI绘画, 图像生成, 设计工具"
        />
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">主要功能（每行一条）</label>
        <textarea
          className="w-full h-24 rounded-xl border border-border bg-input px-4 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          value={featuresInput}
          onChange={(e) => setFeaturesInput(e.target.value)}
          placeholder="功能1&#10;功能2&#10;功能3"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-1.5 block">优点（每行一条）</label>
          <textarea
            className="w-full h-20 rounded-xl border border-border bg-input px-4 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
            value={prosInput}
            onChange={(e) => setProsInput(e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">缺点（每行一条）</label>
          <textarea
            className="w-full h-20 rounded-xl border border-border bg-input px-4 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
            value={consInput}
            onChange={(e) => setConsInput(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">使用教程</label>
        <textarea
          className="w-full h-20 rounded-xl border border-border bg-input px-4 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          value={formData.tutorial}
          onChange={(e) => setFormData({ ...formData, tutorial: e.target.value })}
        />
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isFeatured}
            onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
            className="w-4 h-4 rounded border-border"
          />
          <span className="text-sm">精选推荐</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isNew}
            onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
            className="w-4 h-4 rounded border-border"
          />
          <span className="text-sm">新上线</span>
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-border">
        <Button type="button" variant="outline" onClick={onCancel}>
          取消
        </Button>
        <Button type="submit" variant="gradient">
          <Save className="w-4 h-4 mr-1" />
          保存
        </Button>
      </div>
    </form>
  );
}

export default withAuth(AdminPage);
