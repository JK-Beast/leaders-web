import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

interface BusinessDetail {
    id: string;
    title: string;
    subtitle: string;
    desc: string;
    stats: string;
    detailContent: string[]; // List of specific achievements/processes
    color: string;
    icon: React.ReactNode;
}

const businessData: BusinessDetail[] = [
    {
        id: 'evaluation',
        title: '평가·채용',
        subtitle: 'Assessment',
        desc: '공정성과 신뢰성을 보장하는 평가 시스템',
        stats: '감독관 400+',
        color: 'bg-blue-600',
        detailContent: [
            "IBT (Internet Based Test) 자체 플랫폼 보유",
            "NCS 기반 블라인드 채용 컨설팅 수행",
            "공공기관 채용 비리 방지 공정 채용 감사",
            "400명 이상의 전문 감독관 인력풀 운영",
            "연간 5만 명 이상의 안정적인 필기시험 운영 실적"
        ],
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
    },
    {
        id: 'career',
        title: '진로·취업',
        subtitle: 'Career',
        desc: '생애 주기에 맞춘 맞춤형 진로 설계',
        stats: '합격률 82.8%',
        color: 'bg-indigo-600',
        detailContent: [
            "대전광역시교육청 취업사관학교 8년 연속 운영",
            "특성화고/마이스터고 맞춤형 취업 역량 강화",
            "대학생 입사지원서 첨삭 및 실전 모의면접",
            "신중년 생애설계 및 재취업 컨설팅",
            "평균 취업 합격률 82.8% 달성 (2023년 기준)"
        ],
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
    },
    {
        id: 'ai-edu',
        title: 'AI·교육',
        subtitle: 'Future Edu',
        desc: '4차 산업혁명을 선도하는 DX 교육',
        stats: 'DX 전문과정',
        color: 'bg-emerald-600',
        detailContent: [
            "디지털 새싹 캠프 운영 (교육부/17개 시도교육청)",
            "재직자 대상 DX 직무 전환 교육",
            "AI 데이터 라벨링 전문가 양성 과정",
            "빅데이터 분석 및 시각화 실무 교육",
            "메타버스 활용 가상 강의실 구축 지원"
        ],
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8z" /></svg>
    },
    {
        id: 'mice',
        title: '행사·MICE',
        subtitle: 'Events',
        desc: '온-오프라인을 넘나드는 하이브리드 행사',
        stats: '메타버스 페스티벌',
        color: 'bg-violet-600',
        detailContent: [
            "대규모 일자리 박람회 기획 및 운영",
            "국제 학술대회 및 포럼 사무국 운영",
            "기업 비전 선포식 및 기념 행사 연출",
            "온라인 웨비나 송출 시스템 보유",
            "메타버스 플랫폼 기반 비대면 행사 개최"
        ],
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" /></svg>
    },
    {
        id: 'global',
        title: '글로벌',
        subtitle: 'Global',
        desc: '세계로 뻗어나가는 K-Education',
        stats: '해외 매칭',
        color: 'bg-orange-500',
        detailContent: [
            "K-Move 스쿨 해외 취업 연수 과정 운영",
            "해외 우수 기업 발굴 및 매칭 시스템",
            "외국인 유학생 대상 한국어 및 한국문화 교육",
            "글로벌 현장학습 및 인턴십 프로그램",
            "한국 교육 콘텐츠 해외 수출 지원"
        ],
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2" /></svg>
    },
    {
        id: 'counseling',
        title: '심리·상담',
        subtitle: 'Counseling',
        desc: '데이터 기반의 전문 심리 솔루션',
        stats: '44,022명 상담',
        color: 'bg-rose-500',
        detailContent: [
            "리더스마인드랩스 전문 상담 센터 운영",
            "누적 상담 44,022건의 임상 데이터 보유",
            "교육 만족도 98.4% 달성",
            "기업 EAP (근로자 지원 프로그램) 위탁 운영",
            "집단 상담 및 힐링 캠프 프로그램 기획"
        ],
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364" /></svg>
    }
];

const BusinessUnfoldSection: React.FC = () => {
    const [activeId, setActiveId] = useState<string | null>(null);
    const detailRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    // Animation when activeId changes
    useEffect(() => {
        if (activeId && detailRef.current) {
            // Lock body scroll
            document.body.style.overflow = 'hidden';
            
            // Animate In
            gsap.fromTo(detailRef.current, 
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
            );
            gsap.to(overlayRef.current, { opacity: 1, duration: 0.3 });
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [activeId]);

    const handleClose = () => {
        gsap.to(detailRef.current, { 
            opacity: 0, y: 50, duration: 0.3, 
            onComplete: () => setActiveId(null) 
        });
        gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
    };

    return (
        <section className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <span className="text-leaders-blue font-bold tracking-widest text-sm uppercase">Business Areas</span>
                        <h2 className="text-4xl font-extrabold text-slate-900 mt-2">Our Expertise</h2>
                    </div>
                    <p className="hidden md:block text-slate-400 text-sm">카드를 클릭하면 상세 내용을 확인할 수 있습니다.</p>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {businessData.map((item) => (
                        <div 
                            key={item.id}
                            onClick={() => setActiveId(item.id)}
                            className="group relative h-80 rounded-2xl p-8 cursor-pointer overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-300 bg-white"
                        >
                            <div className={`absolute top-0 left-0 w-1.5 h-full ${item.color} transition-all duration-300 group-hover:w-full opacity-100 group-hover:opacity-10`}></div>
                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div>
                                    <div className={`w-12 h-12 rounded-lg ${item.color} bg-opacity-10 flex items-center justify-center text-slate-700 mb-6 group-hover:scale-110 transition-transform`}>
                                        <div className="text-slate-800">{item.icon}</div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-900">{item.title}</h3>
                                    <p className="text-slate-400 font-medium text-sm mt-1">{item.subtitle}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 text-sm mb-4 line-clamp-2">{item.desc}</p>
                                    <div className="flex items-center text-sm font-bold text-slate-900">
                                        <span className="w-2 h-2 rounded-full bg-leaders-blue mr-2"></span>
                                        {item.stats}
                                    </div>
                                </div>
                            </div>
                            {/* Hover Icon */}
                            <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                                <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Unfolded Detail View Overlay */}
            {activeId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10">
                    {/* Backdrop */}
                    <div 
                        ref={overlayRef}
                        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm opacity-0"
                        onClick={handleClose}
                    ></div>

                    {/* Content Modal */}
                    <div 
                        ref={detailRef}
                        className="relative w-full max-w-6xl h-full md:h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row opacity-0"
                    >
                        {/* Close Button */}
                        <button 
                            onClick={handleClose}
                            className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors md:text-slate-500 md:bg-slate-100 md:hover:bg-slate-200"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        {(() => {
                            const data = businessData.find(d => d.id === activeId)!;
                            return (
                                <>
                                    {/* Left Panel: Header (Colored) */}
                                    <div className={`md:w-1/3 p-10 text-white ${data.color} relative overflow-hidden flex flex-col justify-center`}>
                                        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                                        <div className="relative z-10">
                                            <div className="opacity-80 text-sm font-bold tracking-widest uppercase mb-2">{data.subtitle}</div>
                                            <h2 className="text-4xl md:text-5xl font-black mb-6">{data.title}</h2>
                                            <div className="w-16 h-1 bg-white/50 mb-8"></div>
                                            <p className="text-lg opacity-90 leading-relaxed font-light">{data.desc}</p>
                                            
                                            <div className="mt-12 bg-white/10 rounded-xl p-6 backdrop-blur-sm border border-white/20">
                                                <div className="text-sm opacity-70 mb-1">Key Performance</div>
                                                <div className="text-3xl font-bold">{data.stats}</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Panel: Details (White) */}
                                    <div className="md:w-2/3 p-10 md:p-16 overflow-y-auto bg-white">
                                        <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                                            <span className={`w-3 h-8 mr-3 rounded-sm ${data.color}`}></span>
                                            세부 실적 및 프로세스
                                        </h3>
                                        
                                        <ul className="space-y-6">
                                            {data.detailContent.map((item, idx) => (
                                                <li key={idx} className="flex items-start group">
                                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-sm font-bold text-slate-500 mr-4 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                                        {idx + 1}
                                                    </span>
                                                    <span className="text-lg text-slate-600 leading-relaxed pt-1 border-b border-slate-100 pb-4 w-full group-hover:text-slate-900 transition-colors">
                                                        {item}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-12 pt-8 border-t border-slate-100 flex gap-4">
                                            <button className={`px-8 py-3 rounded-lg font-bold text-white shadow-lg hover:opacity-90 transition-opacity ${data.color}`}>
                                                제안서 다운로드
                                            </button>
                                            <button className="px-8 py-3 rounded-lg font-bold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors">
                                                문의하기
                                            </button>
                                        </div>
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                </div>
            )}
        </section>
    );
};

export default BusinessUnfoldSection;
