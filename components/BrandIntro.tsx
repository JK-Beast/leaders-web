import React from 'react';
import { Link } from 'react-router-dom';

const BrandIntro: React.FC = () => {
  return (
    <div className="py-24 max-w-7xl mx-auto px-4 relative z-10">
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
             {/* Use a business-appropriate image placeholder */}
             <img 
               src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
               alt="Education Session" 
               className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 bg-leaders-blue/30"></div>
             <div className="absolute bottom-0 left-0 p-8 bg-gradient-to-t from-black/80 to-transparent w-full text-white">
                <p className="font-bold text-xl">LIEE Leaders Institute</p>
             </div>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 space-y-6">
          <div className="border-l-4 border-leaders-blue pl-4">
            <span className="text-leaders-blue font-bold tracking-widest text-sm uppercase">CEO Message</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mt-2">
              "교육의 본질을 지키며,<br/>
              <span className="text-leaders-lightBlue">AI 혁신</span>으로 미래를 엽니다."
            </h2>
          </div>
          
          <p className="text-slate-600 leading-relaxed text-lg">
            (주)리더스교육평가원은 지난 30년간 사람 중심의 교육 가치를 실현해 왔습니다. 
            이제 우리는 <span className="font-bold text-leaders-blue">Leaders Mind Labs AI</span> 기술을 접목하여, 
            가장 신뢰받는 에듀테크 플랫폼으로 도약합니다.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-6">
             <div className="text-center p-4 bg-white rounded-xl shadow-md border border-slate-100">
                <div className="text-leaders-blue font-bold text-lg mb-1">Stability</div>
                <div className="text-sm text-slate-500">안정성</div>
             </div>
             <div className="text-center p-4 bg-white rounded-xl shadow-md border border-slate-100">
                <div className="text-leaders-blue font-bold text-lg mb-1">Innovation</div>
                <div className="text-sm text-slate-500">혁신</div>
             </div>
             <div className="text-center p-4 bg-white rounded-xl shadow-md border border-slate-100">
                <div className="text-leaders-blue font-bold text-lg mb-1">Cooperation</div>
                <div className="text-sm text-slate-500">협력</div>
             </div>
          </div>
          
          <div className="pt-6">
             <Link to="/about" className="inline-block px-8 py-3 bg-slate-800 text-white font-semibold rounded-lg hover:bg-leaders-blue transition-colors shadow-lg">
                자세히 보기
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandIntro;
