"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { AITool, pricingTypes, categories } from '@/lib/types';
import { getFaviconUrl } from '@/lib/data';
import { 
  ExternalLink, 
  Star, 
  Eye, 
  Check, 
  X,
  Sparkles,
  MessageSquare,
  Image as ImageIcon,
  Music,
  Video,
  Code,
  GraduationCap,
  Briefcase,
  PenTool,
  Search,
  Globe
} from 'lucide-react';

// Icon mapping
const iconMap: Record<string, React.ElementType> = {
  MessageSquare,
  Image: ImageIcon,
  Music,
  Video,
  Code,
  GraduationCap,
  Briefcase,
  PenTool,
  Search,
};

// Favicon component with fallback
function ToolFavicon({ website, name, className }: { website: string; name: string; className?: string }) {
  const [hasError, setHasError] = React.useState(false);
  const faviconUrl = getFaviconUrl(website);
  
  if (hasError) {
    return (
      <div className={cn("flex items-center justify-center bg-gradient-to-br from-primary/30 to-secondary/30 rounded-lg", className)}>
        <Globe className="w-1/2 h-1/2 text-primary" />
      </div>
    );
  }
  
  return (
    <img
      src={faviconUrl}
      alt={`${name} logo`}
      className={cn("rounded-lg object-contain bg-card p-1", className)}
      onError={() => setHasError(true)}
    />
  );
}

interface ToolCardProps {
  tool: AITool;
  onClick?: () => void;
}

export function ToolCard({ tool, onClick }: ToolCardProps) {
  const pricingInfo = pricingTypes.find(p => p.id === tool.pricing);
  const categoryInfo = categories.find(c => c.id === tool.category);

  return (
    <Card 
      className={cn(
        "group cursor-pointer card-hover gradient-border overflow-hidden",
        tool.isFeatured && "ring-1 ring-primary/30"
      )}
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          {/* Logo - Using Favicon */}
          <div className="relative flex-shrink-0">
            <ToolFavicon 
              website={tool.website} 
              name={tool.name} 
              className="w-14 h-14"
            />
            {tool.isNew && (
              <div className="absolute -top-1 -right-1">
                <Badge variant="premium" className="text-[10px] px-1.5 py-0">NEW</Badge>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                {tool.name}
              </h3>
              {tool.isFeatured && (
                <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
              )}
            </div>
            
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {tool.description}
            </p>

            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-xs">
                {categoryInfo?.name}
              </Badge>
              <Badge className={cn("text-xs", pricingInfo?.color)}>
                {pricingInfo?.name}
              </Badge>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              {tool.rating}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {(tool.views / 1000).toFixed(1)}k
            </span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              window.open(tool.website, '_blank');
            }}
          >
            访问官网 <ExternalLink className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

interface ToolDetailProps {
  tool: AITool;
  onClose?: () => void;
}

export function ToolDetail({ tool, onClose }: ToolDetailProps) {
  const pricingInfo = pricingTypes.find(p => p.id === tool.pricing);
  const categoryInfo = categories.find(c => c.id === tool.category);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <ToolFavicon 
          website={tool.website} 
          name={tool.name} 
          className="w-16 h-16"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">{tool.name}</h2>
            {tool.isFeatured && <Sparkles className="w-5 h-5 text-primary" />}
            {tool.isNew && <Badge variant="premium">NEW</Badge>}
          </div>
          <p className="text-muted-foreground mt-1">{tool.description}</p>
          <div className="flex items-center gap-2 mt-3">
            <Badge variant="outline">{categoryInfo?.name}</Badge>
            <Badge className={pricingInfo?.color}>{pricingInfo?.name}</Badge>
            <span className="flex items-center gap-1 text-sm text-muted-foreground ml-2">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              {tool.rating}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Eye className="w-4 h-4" />
              {tool.views.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Long Description */}
      <div>
        <h3 className="font-semibold mb-2">工具介绍</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{tool.longDescription}</p>
      </div>

      {/* Features */}
      <div>
        <h3 className="font-semibold mb-3">主要功能</h3>
        <ul className="space-y-2">
          {tool.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-primary" />
              </div>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Pros & Cons */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold mb-3 text-green-400">优点</h3>
          <ul className="space-y-2">
            {tool.pros.map((pro, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                {pro}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3 text-red-400">缺点</h3>
          <ul className="space-y-2">
            {tool.cons.map((con, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pricing */}
      <div>
        <h3 className="font-semibold mb-2">价格信息</h3>
        <p className="text-muted-foreground text-sm">{tool.pricingDetails}</p>
      </div>

      {/* Tutorial */}
      <div>
        <h3 className="font-semibold mb-2">使用方法</h3>
        <p className="text-muted-foreground text-sm">{tool.tutorial}</p>
      </div>

      {/* Tags */}
      <div>
        <h3 className="font-semibold mb-2">标签</h3>
        <div className="flex flex-wrap gap-2">
          {tool.tags.map((tag, index) => (
            <Badge key={index} variant="ghost">{tag}</Badge>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="flex gap-3 pt-4 border-t border-border">
        <Button 
          variant="gradient" 
          className="flex-1"
          onClick={() => window.open(tool.website, '_blank')}
        >
          访问官网 <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
        <Button variant="outline" onClick={onClose}>
          关闭
        </Button>
      </div>
    </div>
  );
}
