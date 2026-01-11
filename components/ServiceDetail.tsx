import React from 'react';

export interface ProgramRow {
    category: string;
    programName: string;
    target: string;
    description: string;
}

// Full Data Mapping for the 6 Sub-pages
const fullServiceData: Record<string, { title: string; subtitle: string; description: string; programs: ProgramRow[]; stats?: { label: string; value: string }[] }> = {
  'evaluation': {
    title: '평가·채용 솔루션',
    subtitle: 'Assessment & Recruitment',
    description: `리더스교육평가원은 채용의 공정성과 타당성을 확보하기 위한 전문적인 평가 솔루션을 제공합니다.
    
    자체 개발한 IBT(Internet Based Test) 플랫폼은 동시 접속자 1만 명 이상을 안정적으로 수용하며, AI 감독관 기능으로 부정행위를 원천 차단합니다. 또한, 400명 이상의 전문 감독관 인력풀을 보유하여 온/오프라인 시험 운영의 완벽한 보안을 약속합니다.`,
    stats: [
        { label: '전문 감독관', value: '400+' },
        { label: '연간 응시자', value: '50,000+' }
    ],
    programs: [
        { category: '채용설계', programName: 'NCS 기반 채용 컨설팅', target: '공공기관/공기업', description: '직무 분석(Job Analysis) 및 구조화 면접 도구 개발' },
        { category: '필기전형', programName: 'IBT/CBT 온라인 시험', target: '대규모 지원자', description: 'AI 부정행위 탐지 및 자동 채점 시스템 제공' },
        { category: '면접전형', programName: '전문 면접관 파견', target: '채용 기업', description: '외부 전문 면접관 파견 및 면접 진행 프로세스 총괄' },
        { category: '감사', programName: '공정채용 감사', target: '공공기관', description: '채용 비리 방지를 위한 전 과정 모니터링 및 감사 보고서 작성' }
    ]
  },
  'career': {
    title: '진로·취업',
    subtitle: 'Career & Employment',
    description: `대전광역시교육청 취업사관학교를 8년 연속 운영해 온 노하우로, 학생 개개인의 적성에 맞는 진로를 설계합니다.
    
    진로 탐색부터 실전 모의 면접, 그리고 사후 관리까지 All-in-One 솔루션을 제공하며, 2023년 기준 82.8%의 경이로운 취업 합격률을 달성했습니다.`,
    stats: [
        { label: '취업사관학교', value: '8년 연속' },
        { label: '취업 합격률', value: '82.8%' }
    ],
    programs: [
        { category: '특성화고', programName: '취업사관학교', target: '고등학생', description: '직무 기초 소양부터 실전 취업 스킬까지 집중 교육 (교육청 위탁)' },
        { category: '대학생', programName: '취업 역량 강화 캠프', target: '대학생', description: '입사지원서 첨삭, 모의면접, 퍼스널 컬러 및 이미지 메이킹' },
        { category: '청년', programName: '청년도전지원사업', target: '구직 단념 청년', description: '자존감 회복 및 진로 탐색을 통한 사회 재진입 지원' },
        { category: '전직지원', programName: '생애설계 서비스', target: '중장년층', description: '퇴직 예정자 재취업 및 창업 컨설팅, 라이프 플래닝' }
    ]
  },
  'ai-edu': {
    title: 'AI·디지털 DX',
    subtitle: 'Digital Transformation Education',
    description: `4차 산업혁명 시대에 필수적인 디지털 역량(Digital Competency)을 함양합니다.
    
    미래 인재를 위한 '디지털 새싹' 프로그램부터 재직자를 위한 'DX 직무 전환' 과정까지, AI·빅데이터·메타버스 등 최신 기술 트렌드를 반영한 실습 중심의 교육 과정을 운영합니다.`,
    stats: [
        { label: '디지털 새싹', value: '운영기관' },
        { label: '교육 만족도', value: '4.8/5.0' }
    ],
    programs: [
        { category: '기업교육', programName: '재직자 DX 직무전환', target: '기업 임직원', description: '비전공자를 위한 No-Code AI 툴 활용 및 업무 자동화 실습' },
        { category: '청소년', programName: '디지털 새싹 캠프', target: '초/중/고', description: '피지컬 컴퓨팅, 로봇 코딩, AI 모델링 체험형 교육' },
        { category: '전문가과정', programName: 'AI 데이터 라벨링', target: '취업 희망자', description: '고품질 AI 학습용 데이터 가공 및 검수 전문가 양성' },
        { category: '플랫폼', programName: '메타버스 아카데미', target: '전 연령', description: '게더타운/ZEP 기반 가상 연수원 구축 및 운영' }
    ]
  },
  'mice': {
    title: '행사·MICE',
    subtitle: 'Meeting, Incentive, Convention, Exhibition',
    description: `국제 회의, 컨퍼런스, 박람회 등 MICE 산업의 새로운 표준을 제시합니다.
    
    오프라인의 현장감과 온라인의 확장성을 결합한 하이브리드(Hybrid) 행사 기획 능력을 보유하고 있으며, 메타버스 페스티벌 등 가상 공간에서의 대규모 행사도 성공적으로 수행합니다.`,
    stats: [
        { label: '행사 수행', value: '100+' },
        { label: '온라인 송출', value: '4K 지원' }
    ],
    programs: [
        { category: '박람회', programName: '일자리 페스티벌', target: '지자체/기관', description: '대규모 채용 박람회 기획, 부스 설치, 매칭 시스템 운영' },
        { category: '컨퍼런스', programName: '국제 학술대회', target: '학회/협회', description: '초록 접수, 사전 등록 관리, 행사장 조성 및 의전' },
        { category: '이벤트', programName: '비전 선포식', target: '기업/기관', description: '행사 연출, 홍보 영상 제작, VIP 의전 및 경호' },
        { category: '온라인', programName: '웨비나 라이브', target: '하이브리드 행사', description: '전문 방송 장비(지미집, 스위처 등)를 활용한 실시간 중계' }
    ]
  },
  'global': {
    title: '글로벌 사업',
    subtitle: 'Global Education & Exchange',
    description: `우수한 대한민국 교육 콘텐츠를 해외에 전파하고, 글로벌 인재가 세계 무대에서 활약할 수 있도록 지원합니다.
    
    K-Move 스쿨을 통해 청년들의 해외 취업을 돕고, 해외 대학 탐방 및 유학생 유치를 위한 글로벌 매칭 시스템을 가동하고 있습니다.`,
    stats: [
        { label: '진출 국가', value: '10+' },
        { label: '해외 취업', value: 'K-Move' }
    ],
    programs: [
        { category: '해외취업', programName: 'K-Move 스쿨', target: '청년 구직자', description: '직무+어학 연수 후 미국, 일본, 호주 등 해외 기업 매칭' },
        { category: '유학생', programName: '한국어/문화 교육', target: '외국인 유학생', description: '한국 생활 적응 및 국내 취업 연계 프로그램' },
        { category: '교류', programName: '글로벌 현장학습', target: '특성화고/대학생', description: '해외 선진 기업/기관 탐방 및 단기 인턴십' },
        { category: '콘텐츠', programName: 'K-Edu 수출', target: '해외 기관', description: '자체 개발 직무 교육 커리큘럼 및 교재 해외 보급' }
    ]
  },
  'mind': {
    title: '심리·상담',
    subtitle: 'Psychology & Counseling (Leaders Mind Labs)',
    description: `과학적인 심리 검사 도구와 임상 경험이 풍부한 전문 상담진이 마음의 건강을 돌봅니다.
    
    '리더스마인드랩스'는 누적 44,022명의 상담 데이터를 기반으로 개인 맞춤형 심리 솔루션을 제공하며, 기업 EAP(근로자 지원 프로그램)를 통해 조직의 건강한 성장을 돕습니다.`,
    stats: [
        { label: '누적 상담', value: '44,022명' },
        { label: '만족도', value: '98.4%' }
    ],
    programs: [
        { category: '심리검사', programName: '종합심리평가', target: '전 연령', description: '지능, 정서, 성격 등을 종합적으로 분석하는 풀 배터리 검사' },
        { category: '기업상담', programName: 'EAP 프로그램', target: '기업 임직원', description: '직무 스트레스 관리, 조직 소통 및 리더십 워크숍' },
        { category: '집단상담', programName: '힐링 캠프', target: '단체', description: '미술/음악 치료, 명상 등을 활용한 치유 및 회복 프로그램' },
        { category: '교육', programName: '부모 교육 코칭', target: '학부모', description: '자녀 양육 코칭 및 가족 관계 개선을 위한 솔루션' }
    ]
  }
};


interface ServiceDetailProps {
    slug: string;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ slug }) => {
    const data = fullServiceData[slug];
    
    if (!data) return <div className="pt-32 text-center">Service Not Found</div>;

    // Simple Icon Logic based on slug
    const getIcon = (key: string) => {
        switch(key) {
            case 'evaluation': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />;
            case 'career': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />;
            case 'ai-edu': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8z" />;
            case 'mice': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />;
            case 'global': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2" />;
            case 'mind': return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364" />;
            default: return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />;
        }
    };

    return (
        <div className="pt-24 pb-24 min-h-screen bg-white">
            {/* Minimalist Hero for Sub-page */}
            <div className="bg-slate-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-start md:items-center justify-between">
                    <div>
                        <div className="flex items-center space-x-2 text-leaders-blue mb-4">
                            <span className="p-2 bg-blue-100 rounded-lg">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {getIcon(slug)}
                                </svg>
                            </span>
                            <span className="font-bold tracking-widest text-sm uppercase">{data.subtitle}</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">{data.title}</h1>
                        <p className="text-lg text-slate-500 max-w-2xl whitespace-pre-line leading-relaxed">{data.description}</p>
                    </div>
                    {/* Key Stats for this Service */}
                    <div className="mt-8 md:mt-0 flex gap-6">
                        {data.stats?.map((stat, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-[140px]">
                                <div className="text-xs text-slate-400 font-bold uppercase mb-1">{stat.label}</div>
                                <div className="text-2xl font-bold text-leaders-blue">{stat.value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Table */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="flex flex-col lg:flex-row gap-12">
                     <div className="lg:w-1/4">
                        <h3 className="text-xl font-bold text-slate-900 mb-6 sticky top-28">주요 프로그램 안내</h3>
                     </div>
                     <div className="lg:w-3/4">
                        <div className="space-y-4">
                            {data.programs.map((prog, idx) => (
                                <div key={idx} className="group p-6 rounded-xl border border-slate-100 hover:border-leaders-blue hover:shadow-lg transition-all bg-white flex flex-col md:flex-row gap-6 items-start md:items-center">
                                    <div className="flex-shrink-0 w-24">
                                        <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-bold group-hover:bg-blue-100 group-hover:text-leaders-blue transition-colors">
                                            {prog.category}
                                        </span>
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="text-lg font-bold text-slate-900 mb-1">{prog.programName}</h4>
                                        <p className="text-slate-600 text-sm">{prog.description}</p>
                                    </div>
                                    <div className="flex-shrink-0 text-sm text-slate-400 font-medium w-24 text-right">
                                        {prog.target}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Call to Action Box */}
                        <div className="mt-12 p-8 bg-slate-900 rounded-2xl text-white flex flex-col md:flex-row items-center justify-between">
                            <div>
                                <h4 className="text-xl font-bold mb-2">맞춤형 솔루션이 필요하신가요?</h4>
                                <p className="text-slate-400 text-sm">기업/기관의 요구사항에 맞는 최적의 교육 프로그램을 제안해 드립니다.</p>
                            </div>
                            <button className="mt-6 md:mt-0 px-8 py-3 bg-leaders-blue hover:bg-blue-600 rounded-lg font-bold transition-colors">
                                제안서 요청하기
                            </button>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;
