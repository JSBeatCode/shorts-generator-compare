'use client';

import { useState } from 'react';
import { Search, Filter, Download, Share2, Trash2, Play, Clock } from 'lucide-react';

// 임시 더미 데이터
const dummyVideos = [
  {
    id: '1',
    title: '해변 석양 서핑',
    description: '아름다운 석양이 지는 해변에서 서핑하는 장면',
    status: 'completed',
    createdAt: new Date('2024-01-10'),
    thumbnailUrl: null,
    duration: 30,
  },
  {
    id: '2',
    title: '도시 야경 타임랩스',
    description: '서울 도심의 밤 풍경을 타임랩스로',
    status: 'processing',
    createdAt: new Date('2024-01-12'),
    thumbnailUrl: null,
    duration: 45,
  },
  {
    id: '3',
    title: '자연 다큐멘터리',
    description: '숲 속 동물들의 일상을 담은 영상',
    status: 'completed',
    createdAt: new Date('2024-01-13'),
    thumbnailUrl: null,
    duration: 60,
  },
];

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'completed' | 'processing'>('all');

  const filteredVideos = dummyVideos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || video.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">
          나의 라이브러리
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          생성된 영상을 관리하고 다운로드하세요
        </p>
      </div>

      {/* 검색 및 필터 */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="영상 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-slate-900 dark:text-white"
            />
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-3 rounded-xl font-medium transition-all ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              전체
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-3 rounded-xl font-medium transition-all ${
                filter === 'completed'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              완료
            </button>
            <button
              onClick={() => setFilter('processing')}
              className={`px-4 py-3 rounded-xl font-medium transition-all ${
                filter === 'processing'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              처리중
            </button>
          </div>
        </div>
      </div>

      {/* 영상 그리드 */}
      {filteredVideos.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-slate-400 mb-4">
            <Filter className="w-16 h-16 mx-auto" />
          </div>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            영상이 없습니다
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
}

function VideoCard({ video }: { video: typeof dummyVideos[0] }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
      {/* 썸네일 영역 */}
      <div className="relative aspect-video bg-slate-100 dark:bg-slate-900 flex items-center justify-center group cursor-pointer">
        <Play className="w-16 h-16 text-slate-400 group-hover:text-primary-600 transition-colors" />
        
        {video.status === 'processing' && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="text-white text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 animate-spin" />
              <p className="text-sm font-medium">처리중...</p>
            </div>
          </div>
        )}

        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
          {video.duration}초
        </div>
      </div>

      {/* 정보 영역 */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 truncate">
          {video.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
          {video.description}
        </p>
        
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-500 mb-4">
          <span>{video.createdAt.toLocaleDateString('ko-KR')}</span>
          <span className={`px-2 py-1 rounded ${
            video.status === 'completed'
              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
              : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
          }`}>
            {video.status === 'completed' ? '완료' : '처리중'}
          </span>
        </div>

        {/* 액션 버튼 */}
        {video.status === 'completed' && (
          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              <Download className="w-4 h-4" />
              <span className="text-sm font-medium">다운로드</span>
            </button>
            <button className="p-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="p-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}