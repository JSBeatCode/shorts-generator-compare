import Link from 'next/link';
import { Sparkles, Zap, Clock, Palette } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="text-center py-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          <span>AI 기반 영상 생성</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
          AI로 만드는<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">
            숏폼 콘텐츠
          </span>
        </h1>
        
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
          단 몇 초 만에 AI가 당신의 아이디어를 매력적인 숏츠 영상으로 변환합니다.
          전문적인 편집 기술 없이도 완벽한 콘텐츠를 만들어보세요.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/create"
            className="px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl"
          >
            지금 시작하기
          </Link>
          <button className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700">
            예시 보기
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-12">
          강력한 기능들
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Zap className="w-8 h-8 text-yellow-500" />}
            title="빠른 생성"
            description="AI가 몇 초 만에 콘텐츠를 분석하고 최적화된 영상을 생성합니다."
          />
          
          <FeatureCard 
            icon={<Palette className="w-8 h-8 text-purple-500" />}
            title="다양한 스타일"
            description="시네마틱, 캐주얼, 전문가 등 다양한 스타일로 영상을 제작할 수 있습니다."
          />
          
          <FeatureCard 
            icon={<Clock className="w-8 h-8 text-blue-500" />}
            title="시간 절약"
            description="복잡한 편집 과정 없이 원하는 결과물을 빠르게 얻을 수 있습니다."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <div className="bg-gradient-to-r from-primary-600 to-indigo-600 rounded-3xl p-12 text-white">
          <h2 className="text-4xl font-bold mb-4">
            지금 바로 시작해보세요
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            무료로 첫 영상을 만들어보고 AI의 놀라운 능력을 경험해보세요.
          </p>
          <Link 
            href="/create"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg"
          >
            무료로 시작하기
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-100 dark:border-slate-700">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}