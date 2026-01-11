import React from 'react';
import { Link } from 'react-router-dom';
import { ExpertiseItem } from '../types';

const areas: ExpertiseItem[] = [
  {
    id: '1',
    slug: 'evaluation',
    title: '평가·채용',
    description: '온라인 시험(IBT) 및 공정 채용 감사 시스템.',
    iconPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
  },
  {
    id: '2',
    slug: 'career',
    title: '진로·취업',
    description: '취업사관학교 및 생애설계 프로그램.',
    iconPath: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
  },
  {
    id: '3',
    slug: 'ai-edu',
    title: 'AI·디지털 DX',
    description: 'DX 전문가 양성 및 기업 맞춤형 AI 연수.',
    iconPath: 'M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8z M12 6a1 1 0 100 2 1 1 0 000-2z'
  },
  {
    id: '4',
    slug: 'global',
    title: '글로벌 사업',
    description: 'K-Education 전파 및 해외 취업 지원.',
    iconPath: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064'
  },
  {
    id: '5',
    slug: 'mice',
    title: 'MICE',
    description: '하이브리드 박람회 및 메타버스 이벤트.',
    iconPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
  },
  {
    id: '6',
    slug: 'mind',
    title: '심리·상담',
    description: '리더스마인드랩스 전문 심리 상담.',
    iconPath: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
  }
];

const ExpertiseSection: React.FC = () => {
  return (
    <div className="py-20 px-4 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-leaders-dark">
          OUR EXPERTISE
        </h2>
        <div className="w-20 h-1 bg-leaders-blue mx-auto mb-6"></div>
        <p className="text-slate-500 text-lg">30년의 노하우로 완성된 6대 핵심 사업 영역</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {areas.map((area) => (
          <Link 
            to={`/service/${area.slug}`} 
            key={area.id} 
            className="group bg-white border border-slate-200 hover:border-leaders-blue p-8 rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
          >
            <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-leaders-blue group-hover:text-white transition-colors text-leaders-blue">
              <svg className="w-8 h-8 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={area.iconPath} />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-leaders-blue transition-colors">{area.title}</h3>
            <p className="text-slate-500 leading-relaxed text-sm">{area.description}</p>
            <div className="mt-4 flex items-center text-sm font-semibold text-leaders-blue opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
              자세히 보기 &rarr;
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ExpertiseSection;
