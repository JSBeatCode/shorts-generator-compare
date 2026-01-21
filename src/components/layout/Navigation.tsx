'use client';

import Link from 'next/link';
import { Video, Home, Library, Sparkles } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <Video className="w-6 h-6 text-primary-600" />
            <span>AI Shorts</span>
          </Link>
          
          <div className="flex items-center gap-6">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">홈</span>
            </Link>
            
            <Link 
              href="/create" 
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Sparkles className="w-5 h-5" />
              <span>생성하기</span>
            </Link>
            
            <Link 
              href="/library" 
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <Library className="w-5 h-5" />
              <span className="hidden sm:inline">라이브러리</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}