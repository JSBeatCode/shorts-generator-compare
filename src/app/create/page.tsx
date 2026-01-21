'use client';

import { useState } from 'react';
import { Sparkles, Wand2, Video, Music, Mic } from 'lucide-react';

export default function CreatePage() {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<'cinematic' | 'casual' | 'professional' | 'animated'>('casual');
  const [duration, setDuration] = useState(30);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9' | '1:1'>('9:16');
  const [voiceOver, setVoiceOver] = useState(true);
  const [music, setMusic] = useState(true);

  const handleGenerate = () => {
    console.log('Generating video with:', { prompt, style, duration, aspectRatio, voiceOver, music });
    // API 호출 로직은 나중에 구현
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">
          AI 영상 생성
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          원하는 영상을 설명하면 AI가 자동으로 생성해드립니다
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* 설정 패널 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 프롬프트 입력 */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-100 dark:border-slate-700">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
              영상 설명
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="예: 아름다운 석양이 지는 해변에서 서핑하는 장면, 감성적이고 영화 같은 느낌으로..."
              className="w-full h-32 px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-slate-900 dark:text-white resize-none"
            />
          </div>

          {/* 스타일 선택 */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-100 dark:border-slate-700">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-4">
              영상 스타일
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(['cinematic', 'casual', 'professional', 'animated'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    style === s
                      ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className="font-medium capitalize">{s}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 영상 설정 */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-100 dark:border-slate-700">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-4">
              영상 설정
            </label>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-600 dark:text-slate-400 mb-2">
                  길이: {duration}초
                </label>
                <input
                  type="range"
                  min="15"
                  max="60"
                  step="15"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-600 dark:text-slate-400 mb-2">
                  화면 비율
                </label>
                <div className="flex gap-2">
                  {(['9:16', '16:9', '1:1'] as const).map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`flex-1 py-2 rounded-lg border-2 transition-all ${
                        aspectRatio === ratio
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 추가 옵션 */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-100 dark:border-slate-700">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-4">
              추가 기능
            </label>
            
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={voiceOver}
                  onChange={(e) => setVoiceOver(e.target.checked)}
                  className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                />
                <Mic className="w-5 h-5 text-slate-400" />
                <span className="text-slate-700 dark:text-slate-300">AI 보이스오버 추가</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={music}
                  onChange={(e) => setMusic(e.target.checked)}
                  className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                />
                <Music className="w-5 h-5 text-slate-400" />
                <span className="text-slate-700 dark:text-slate-300">배경음악 추가</span>
              </label>
            </div>
          </div>
        </div>

        {/* 미리보기 및 생성 버튼 */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 sticky top-24">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              미리보기
            </h3>
            
            <div className={`bg-slate-100 dark:bg-slate-900 rounded-xl mb-6 flex items-center justify-center ${
              aspectRatio === '9:16' ? 'aspect-[9/16]' : aspectRatio === '16:9' ? 'aspect-video' : 'aspect-square'
            }`}>
              <Video className="w-12 h-12 text-slate-400" />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim()}
              className="w-full py-4 bg-gradient-to-r from-primary-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
            >
              <Wand2 className="w-5 h-5" />
              영상 생성하기
            </button>

            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-start gap-2">
                <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  AI가 최적의 영상을 생성하는데 약 30-60초가 소요됩니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}