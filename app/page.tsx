"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { SearchInput } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Header, Footer } from '@/components/layout';
import { ToolCard, ToolDetail } from '@/components/tool-card';
import { ArticleCard, ArticleDetail } from '@/components/article-card';
import { 
  aiTools, 
  articles, 
  getSiteStats, 
  getCategoryStats,
  getFeaturedTools,
  getPopularTools,
  searchTools,
  getToolsByCategory,
} from '@/lib/data';
import { categories, pricingTypes, articleCategories, AITool, Article, Category, PricingType } from '@/lib/types';
import {
  Sparkles,
  TrendingUp,
  Zap,
  Star,
  ArrowRight,
  Filter,
  X,
  MessageSquare,
  Image,
  Music,
  Video,
  Code,
  GraduationCap,
  Briefcase,
  PenTool,
  Search,
  BarChart3,
  Users,
  Eye,
  Layers
} from 'lucide-react';

// Icon mapping
const iconMap: Record<string, React.ElementType> = {
  MessageSquare,
  Image,
  Music,
  Video,
  Code,
  GraduationCap,
  Briefcase,
  PenTool,
  Search,
};

export default function HomePage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<Category | 'all'>('all');
  const [selectedPricing, setSelectedPricing] = React.useState<PricingType | 'all'>('all');
  const [selectedTool, setSelectedTool] = React.useState<AITool | null>(null);
  const [selectedArticle, setSelectedArticle] = React.useState<Article | null>(null);
  const [showFilters, setShowFilters] = React.useState(false);
  
  const stats = getSiteStats();
  const categoryStats = getCategoryStats();
  const featuredTools = getFeaturedTools();
  const popularTools = getPopularTools(6);

  // Filter tools based on search and filters
  const filteredTools = React.useMemo(() => {
    let result = aiTools;
    
    if (searchQuery) {
      result = searchTools(searchQuery);
    }
    
    if (selectedCategory !== 'all') {
      result = result.filter(tool => tool.category === selectedCategory);
    }
    
    if (selectedPricing !== 'all') {
      result = result.filter(tool => tool.pricing === selectedPricing);
    }
    
    return result;
  }, [searchQuery, selectedCategory, selectedPricing]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedPricing('all');
  };

  const hasFilters = searchQuery || selectedCategory !== 'all' || selectedPricing !== 'all';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
          
          <div className="container relative">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="premium" className="mb-4 animate-pulse-glow">
                <Sparkles className="w-3 h-3 mr-1" />
                收录 {stats.totalTools}+ 款AI工具
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                发现最好用的{' '}
                <span className="gradient-text">AI工具</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance">
                全网最全AI工具导航，涵盖文本、图像、音频、视频、编程等多个领域。
                <br className="hidden md:block" />
                帮助你快速找到提升效率的最佳AI助手。
              </p>

              {/* Search Bar */}
              <div className="max-w-xl mx-auto">
                <SearchInput
                  placeholder="搜索AI工具名称、功能或标签..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onClear={() => setSearchQuery('')}
                  className="h-14 text-base bg-card border-border/50 focus:border-primary"
                />
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                {[
                  { icon: Layers, label: '工具总数', value: stats.totalTools },
                  { icon: BarChart3, label: '分类数量', value: stats.totalCategories },
                  { icon: Eye, label: '总浏览量', value: `${(stats.totalViews / 1000).toFixed(0)}k` },
                  { icon: Users, label: '文章数量', value: stats.totalArticles },
                ].map((stat, index) => (
                  <div 
                    key={index}
                    className="glass rounded-xl p-4 text-center animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-12 border-t border-border/50">
          <div className="container">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" />
                工具分类
              </h2>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {categories.map((category, index) => {
                const Icon = iconMap[category.icon] || MessageSquare;
                const count = categoryStats[category.id] || 0;
                const isSelected = selectedCategory === category.id;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(isSelected ? 'all' : category.id)}
                    className={cn(
                      "group relative p-4 rounded-xl border transition-all duration-300 text-left",
                      isSelected 
                        ? "border-primary bg-primary/10 glow-sm" 
                        : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors",
                      isSelected 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-medium text-sm mb-1">{category.name}</h3>
                    <p className="text-xs text-muted-foreground">{count} 款工具</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Tools Section */}
        {!hasFilters && (
          <section className="py-12 border-t border-border/50">
            <div className="container">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary" />
                  精选推荐
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setSelectedCategory('all')}>
                  查看全部 <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {featuredTools.slice(0, 6).map((tool, index) => (
                  <div 
                    key={tool.id}
                    className="animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <ToolCard 
                      tool={tool} 
                      onClick={() => setSelectedTool(tool)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Tools Section */}
        <section className="py-12 border-t border-border/50" id="tools">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  {hasFilters ? '搜索结果' : '全部工具'}
                  <Badge variant="ghost" className="ml-2">{filteredTools.length}</Badge>
                </h2>
                {hasFilters && (
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    {searchQuery && (
                      <Badge variant="secondary" removable onRemove={() => setSearchQuery('')}>
                        搜索: {searchQuery}
                      </Badge>
                    )}
                    {selectedCategory !== 'all' && (
                      <Badge variant="secondary" removable onRemove={() => setSelectedCategory('all')}>
                        分类: {categories.find(c => c.id === selectedCategory)?.name}
                      </Badge>
                    )}
                    {selectedPricing !== 'all' && (
                      <Badge variant="secondary" removable onRemove={() => setSelectedPricing('all')}>
                        价格: {pricingTypes.find(p => p.id === selectedPricing)?.name}
                      </Badge>
                    )}
                    <button 
                      onClick={clearFilters}
                      className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                    >
                      <X className="w-3 h-3" /> 清除筛选
                    </button>
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="w-4 h-4 mr-1" />
                  筛选
                </Button>
              </div>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <Card className="mb-6 animate-fade-in">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">价格类型</label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setSelectedPricing('all')}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-sm transition-colors",
                            selectedPricing === 'all' 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-muted hover:bg-muted/80"
                          )}
                        >
                          全部
                        </button>
                        {pricingTypes.map((type) => (
                          <button
                            key={type.id}
                            onClick={() => setSelectedPricing(type.id)}
                            className={cn(
                              "px-3 py-1.5 rounded-lg text-sm transition-colors",
                              selectedPricing === type.id 
                                ? "bg-primary text-primary-foreground" 
                                : "bg-muted hover:bg-muted/80"
                            )}
                          >
                            {type.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Tools Grid */}
            {filteredTools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTools.map((tool, index) => (
                  <div 
                    key={tool.id}
                    className="animate-fade-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ToolCard 
                      tool={tool} 
                      onClick={() => setSelectedTool(tool)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-2">未找到相关工具</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  尝试修改搜索条件或清除筛选
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  清除筛选
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Articles Section */}
        <section className="py-12 border-t border-border/50 bg-card/30" id="articles">
          <div className="container">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                博主文章
              </h2>
              <Button variant="ghost" size="sm">
                查看全部 <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <Tabs defaultValue="all" variant="pills">
              <TabsList className="mb-6">
                <TabsTrigger value="all">全部</TabsTrigger>
                {articleCategories.map((cat) => (
                  <TabsTrigger key={cat.id} value={cat.id}>{cat.name}</TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="all">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {articles.map((article, index) => (
                    <div 
                      key={article.id}
                      className="animate-fade-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <ArticleCard 
                        article={article}
                        variant={index === 0 ? 'featured' : 'default'}
                        onClick={() => setSelectedArticle(article)}
                      />
                    </div>
                  ))}
                </div>
              </TabsContent>

              {articleCategories.map((cat) => (
                <TabsContent key={cat.id} value={cat.id}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {articles
                      .filter(a => a.category === cat.id)
                      .map((article, index) => (
                        <div 
                          key={article.id}
                          className="animate-fade-up"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <ArticleCard 
                            article={article}
                            onClick={() => setSelectedArticle(article)}
                          />
                        </div>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />

      {/* Tool Detail Dialog */}
      <Dialog open={!!selectedTool} onOpenChange={() => setSelectedTool(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedTool && (
            <ToolDetail 
              tool={selectedTool} 
              onClose={() => setSelectedTool(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Article Detail Dialog */}
      <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedArticle && (
            <ArticleDetail 
              article={selectedArticle}
              onClose={() => setSelectedArticle(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
