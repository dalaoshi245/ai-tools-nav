"use client";

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  Sparkles, 
  Menu, 
  X,
  Settings,
  FileText,
  Home
} from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg hidden sm:block">AI工具导航</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            href="/" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <Home className="w-4 h-4" />
            首页
          </Link>
          <Link 
            href="#articles" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <FileText className="w-4 h-4" />
            博主文章
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="gradient" size="sm">
            提交工具
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border animate-fade-in">
          <nav className="container py-4 space-y-2">
            <Link 
              href="/"
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Home className="w-4 h-4" />
              首页
            </Link>
            <Link 
              href="#articles"
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <FileText className="w-4 h-4" />
              博主文章
            </Link>
            <div className="pt-2">
              <Button variant="gradient" className="w-full">
                提交工具
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">AI工具导航</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              全网最全的AI工具导航网站，收录数百款AI工具，提供详细评测、使用教程和官网直达。帮助你发现最适合的AI工具，提升工作效率。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">首页</Link></li>
              <li><Link href="#articles" className="hover:text-foreground transition-colors">博主文章</Link></li>
              <li><Link href="#tools" className="hover:text-foreground transition-colors">全部工具</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">热门分类</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/?category=text" className="hover:text-foreground transition-colors">文本生成</Link></li>
              <li><Link href="/?category=image" className="hover:text-foreground transition-colors">图像处理</Link></li>
              <li><Link href="/?category=code" className="hover:text-foreground transition-colors">编程辅助</Link></li>
              <li><Link href="/?category=audio" className="hover:text-foreground transition-colors">音频处理</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 AI工具导航. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">隐私政策</Link>
            <Link href="#" className="hover:text-foreground transition-colors">使用条款</Link>
            <Link href="#" className="hover:text-foreground transition-colors">联系我们</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
