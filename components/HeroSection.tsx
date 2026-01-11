import React, { useState, useEffect } from 'react';

const HeroSection: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = "30년의 신뢰, AI로 여는 교육의 미래";

  useEffect(() => {
    let index = 0;
    let interval: any;

    const startTimeout = setTimeout(() => {
        interval = setInterval(() => {
          setText(fullText.slice(0, index));
          index++;
          if (index > fullText.length) {
            clearInterval(interval);
          }
        }, 150);
    }, 800);

    return () => {
        clearTimeout(startTimeout);
        if (interval) clearInterval(interval);
    };
  }, []);

  return (
    <section className="flex flex-col items-center justify-center min-h-[75vh] text-center px-4 relative z-10 pt-32 pb-20">
      <div className="space-y-12 max-w-5xl mx-auto">
        {/* Badge with Gradient Border */}
        <div className="p-[1px] rounded-full bg-gradient-to-r from-[#006cb7] to-[#5bbae5] inline-block shadow-lg shadow-blue-100 animate-float">
            <div className="inline-flex items-center space-x-2 px-6 py-2 rounded-full bg-white backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#006cb7] animate-pulse"></span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#006cb7] to-[#0f172a] text-sm font-bold tracking-widest uppercase">
                    Leaders Institute for Education & Evaluation
                </span>
            </div>
        </div>

        {/* Main Copy with Gradient */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-slate-900 drop-shadow-sm min-h-[1.4em]">
          <span className="typing-cursor bg-clip-text text-transparent bg-gradient-to-r from-slate-800 via-slate-900 to-[#006cb7]">
            {text}
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-light mt-8">
          <span className="font-bold text-slate-800">(주)리더스교육평가원</span>은 검증된 데이터와<br className="hidden md:block"/> 
          <span className="text-[#006cb7] font-semibold">지능형 변화 관리(Intelligent Change Management)</span>로
          가장 혁신적인 교육 솔루션을 제안합니다.
        </p>

        <div className="pt-10 flex gap-6 justify-center">
            {/* Primary Button: Gradient */}
            <button className="px-10 py-4 bg-gradient-to-r from-[#006cb7] to-[#005a99] text-white font-bold rounded-xl shadow-[0_10px_20px_-5px_rgba(0,108,183,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(0,108,183,0.5)] transition-all transform hover:-translate-y-1 text-lg border border-transparent">
                서비스 소개서 다운로드
            </button>
            {/* Secondary Button: Clean White */}
            <button className="px-10 py-4 bg-white text-slate-700 font-bold rounded-xl border border-slate-200 hover:border-[#006cb7] hover:text-[#006cb7] transition-all text-lg shadow-sm hover:shadow-md">
                상담 문의하기
            </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;