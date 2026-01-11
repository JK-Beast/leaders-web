import React from 'react';

// 1. Partners Section (Scrolling Bar)
export const PartnerSection: React.FC = () => {
    const partners = ["교육부", "고용노동부", "삼성전자", "현대자동차", "SK", "LG", "한국생산성본부", "대전광역시", "한국산업인력공단"];
    return (
        <div className="w-full bg-slate-50 border-b border-slate-200 py-6 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-2 text-xs font-bold text-slate-400 uppercase tracking-widest">Trusted Partners</div>
            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex space-x-12">
                    {[...partners, ...partners, ...partners].map((p, i) => (
                        <span key={i} className="text-lg font-bold text-slate-300 hover:text-slate-500 transition-colors cursor-default">
                            {p}
                        </span>
                    ))}
                </div>
            </div>
            <style>{`
                .animate-marquee { animation: marquee 30s linear infinite; }
                @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
            `}</style>
        </div>
    );
};

// 2. Intro Section (3 Key Values)
export const IntroSection: React.FC = () => {
    return (
        <div className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Core Values</h2>
                    <p className="text-slate-500">리더스교육평가원은 안정된 시스템과 혁신적인 기술, 그리고 협력을 통해 교육의 미래를 만들어갑니다.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: 'Stability', kor: '안정성', desc: '검증된 평가 보안 시스템', color: 'bg-blue-50 text-blue-600' },
                        { title: 'Innovation', kor: '혁신', desc: 'AI 기반 DX 교육 솔루션', color: 'bg-indigo-50 text-indigo-600' },
                        { title: 'Cooperation', kor: '협력', desc: '400+ 파트너십 네트워크', color: 'bg-teal-50 text-teal-600' }
                    ].map((item, idx) => (
                        <div key={idx} className="group p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center">
                            <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
                                <div className="w-3 h-3 bg-current rounded-full"></div>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                            <div className="text-sm font-bold text-slate-400 mt-1 mb-4">{item.kor}</div>
                            <p className="text-slate-500">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// 3. Community Section (Notice & Q&A)
export const CommunitySection: React.FC = () => {
    return (
        <div className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Notice */}
                <div className="bg-white p-8 rounded-2xl shadow-clean">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-900">Notice</h3>
                        <a href="#" className="text-sm text-slate-400 hover:text-leaders-blue">+ More</a>
                    </div>
                    <ul className="space-y-4">
                        {[
                            "[공지] 2024년 하반기 NCS 채용 컨설팅 기업 모집",
                            "제 8기 취업사관학교 수료식 안내",
                            "서버 점검 안내 (10/24 02:00 ~ 06:00)",
                            "리더스마인드랩스 신규 상담 프로그램 런칭"
                        ].map((notice, i) => (
                            <li key={i} className="flex justify-between items-center group cursor-pointer">
                                <span className="text-slate-600 group-hover:text-leaders-blue truncate w-3/4">{notice}</span>
                                <span className="text-xs text-slate-400">2024.10.2{4-i}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                {/* Q&A Box */}
                <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-2">Q&A Center</h3>
                        <p className="text-slate-400 mb-6">궁금한 점이 있으신가요? 전문가가 답변해드립니다.</p>
                        <button className="px-6 py-2 bg-leaders-blue rounded-lg font-bold text-sm hover:bg-blue-600 transition-colors">
                            1:1 문의하기
                        </button>
                    </div>
                    <div className="absolute right-0 bottom-0 opacity-10 transform translate-y-1/4 translate-x-1/4">
                        <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

// 4. Brand Section (Circle Icons)
export const BrandSection: React.FC = () => {
    const brands = [
        { name: 'Wind Bres', desc: 'Career Solution' },
        { name: 'Mind Labs', desc: 'Psychology Center' },
        { name: 'Rise Gen', desc: 'Future Education' }
    ];
    return (
        <div className="py-20 bg-white border-t border-slate-100">
            <div className="max-w-4xl mx-auto px-6 text-center">
                 <h3 className="text-lg font-bold text-slate-900 mb-12">Family Brands</h3>
                 <div className="flex justify-center gap-8 md:gap-20">
                    {brands.map((b, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-slate-100 flex flex-col items-center justify-center group-hover:border-leaders-blue group-hover:bg-blue-50 transition-all duration-300">
                                <span className="font-bold text-slate-800 group-hover:text-leaders-blue">{b.name}</span>
                            </div>
                            <p className="mt-4 text-xs font-bold text-slate-400 tracking-wider group-hover:text-leaders-blue">{b.desc}</p>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
};
