"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Article, articleCategories } from '@/lib/types';
import { Eye, Heart, Calendar, ArrowRight } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onClick?: () => void;
  variant?: 'default' | 'featured';
}

export function ArticleCard({ article, onClick, variant = 'default' }: ArticleCardProps) {
  const categoryInfo = articleCategories.find(c => c.id === article.category);

  if (variant === 'featured') {
    return (
      <Card 
        className="group cursor-pointer card-hover gradient-border overflow-hidden"
        onClick={onClick}
      >
        <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <div className="text-6xl opacity-30">📝</div>
          <div className="absolute top-3 left-3">
            <Badge variant="premium">{categoryInfo?.name}</Badge>
          </div>
        </div>
        <CardContent className="p-5">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {article.excerpt}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-primary-foreground">
                {article.author.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium">{article.author.name}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {article.publishedAt}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {article.views}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5" />
                {article.likes}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className="group cursor-pointer card-hover gradient-border overflow-hidden"
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-xs">{categoryInfo?.name}</Badge>
            </div>
            <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {article.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {article.excerpt}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                  {article.author.name.charAt(0)}
                </div>
                <span className="text-xs text-muted-foreground">{article.author.name}</span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">{article.publishedAt}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  {article.views}
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5" />
                  {article.likes}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface ArticleListProps {
  articles: Article[];
  onArticleClick?: (article: Article) => void;
}

export function ArticleList({ articles, onArticleClick }: ArticleListProps) {
  return (
    <div className="space-y-4">
      {articles.map((article) => (
        <ArticleCard 
          key={article.id} 
          article={article} 
          onClick={() => onArticleClick?.(article)}
        />
      ))}
    </div>
  );
}

interface ArticleDetailProps {
  article: Article;
  onClose?: () => void;
}

export function ArticleDetail({ article, onClose }: ArticleDetailProps) {
  const categoryInfo = articleCategories.find(c => c.id === article.category);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="premium">{categoryInfo?.name}</Badge>
          {article.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="ghost">{tag}</Badge>
          ))}
        </div>
        <h1 className="text-2xl font-bold mb-4">{article.title}</h1>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold text-primary-foreground">
              {article.author.name.charAt(0)}
            </div>
            <div>
              <p className="font-medium">{article.author.name}</p>
              <p className="text-sm text-muted-foreground">{article.author.bio}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {article.publishedAt}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {article.views}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              {article.likes}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="prose prose-invert prose-sm max-w-none">
        <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
          {article.content}
        </p>
      </div>

      {/* Related Tools */}
      {article.relatedTools.length > 0 && (
        <div className="pt-4 border-t border-border">
          <h3 className="font-semibold mb-2">相关工具</h3>
          <div className="flex flex-wrap gap-2">
            {article.relatedTools.map((toolId) => (
              <Badge key={toolId} variant="outline" className="cursor-pointer hover:bg-primary/20">
                {toolId}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
