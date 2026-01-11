import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import ThreeBackground from './components/ThreeBackground';
import Chatbot from './components/Chatbot';
import HeroSection from './components/HeroSection';
import BusinessUnfoldSection from './components/BusinessUnfoldSection';
import CareerCounselingAI from './components/CareerCounselingAI';
import ServiceDetail from './components/ServiceDetail';
import { PartnerSection, IntroSection, CommunitySection, BrandSection } from './components/HomeSections';

// GSAP
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Scroll to top wrapper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-white text-slate-800 font-sans selection:bg-leaders-blue selection:text-white">
        
        {/* Fixed Background */}
        <div className="fixed inset-0 z-0">
           <ThreeBackground />
        </div>

        {/* Navigation - Fixed, Glassmorphism */}
        <header className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-white/95 backdrop-blur-md border-slate-200 h-20 shadow-sm' : 'bg-transparent border-transparent h-24'}`}>
          <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
            
            {/* Logo Construction */}
            <Link to="/" className="flex items-center space-x-2 group z-50">
               <div className="flex items-center gap-3">
                  <div className="flex items-end h-8">
                    {/* LIEE Block Logo Construction */}
                    <div className="flex gap-[2px]">
                        <div className="w-[10px] h-8 bg-[#006cb7] rounded-sm"></div> {/* L vertical */}
                        <div className="flex flex-col justify-between h-8">
                            <div className="w-[10px] h-[10px] bg-[#64748b] rounded-sm opacity-90"></div> {/* I (Top) */}
                            <div className="w-[10px] h-[16px] bg-[#64748b] rounded-sm opacity-90"></div> {/* I (Bottom) */}
                        </div>
                         <div className="flex flex-col justify-between h-8">
                             <div className="w-[10px] h-[6px] bg-[#006cb7] rounded-sm"></div>
                             <div className="w-[10px] h-[6px] bg-[#006cb7] rounded-sm"></div>
                             <div className="w-[10px] h-[10px] bg-[#006cb7] rounded-sm"></div>
                        </div>
                        <div className="flex flex-col justify-between h-8">
                             <div className="w-[10px] h-[6px] bg-[#006cb7] rounded-sm"></div>
                             <div className="w-[10px] h-[6px] bg-[#006cb7] rounded-sm"></div>
                             <div className="w-[10px] h-[10px] bg-[#006cb7] rounded-sm"></div>
                        </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center h-full">
                    <span className="font-extrabold text-xl tracking-tighter text-slate-900 leading-none" style={{ fontFamily: 'Pretendard, sans-serif' }}>
                        (주)리더스교육평가원
                    </span>
                    <span className="text-[10px] text-[#006cb7] tracking-[0.2em] font-bold mt-1 leading-none">
                        LEADERS INSTITUTE
                    </span>
                  </div>
               </div>
            </Link>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-12 text-[17px] font-semibold text-slate-700">
              <Link to="/about" className="hover:text-[#006cb7] transition-colors py-2 relative group">
                회사소개
              </Link>
              
              {/* Dropdown Menu */}
              <div className="group relative py-4">
                 <button className="flex items-center gap-1 hover:text-[#006cb7] transition-colors focus:outline-none">
                    <span className="text-[#006cb7]">사업분야</span>
                    <svg className="w-4 h-4 text-[#006cb7] transform group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                 </button>
                 
                 {/* Dropdown Content */}
                 <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="w-48 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden py-2">
                        {[
                            { name: '평가·채용', link: 'evaluation' },
                            { name: '진로·취업', link: 'career' },
                            { name: 'AI·디지털', link: 'ai-edu' },
                            { name: 'MICE·행사', link: 'mice' },
                            { name: '글로벌', link: 'global' },
                            { name: '심리·상담', link: 'mind' }
                        ].map((item) => (
                            <Link 
                                key={item.link} 
                                to={`/service/${item.link}`} 
                                className="block px-6 py-3 text-[15px] text-slate-600 hover:bg-slate-50 hover:text-[#006cb7] transition-colors font-medium text-center"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                 </div>
              </div>
              
              <Link to="/service/ai-edu" className="hover:text-[#006cb7] transition-colors py-2">
                서비스 안내
              </Link>
            </nav>

            {/* CTA Button */}
            <button className="hidden md:block px-8 py-2.5 bg-[#0f172a] text-white rounded-full font-bold text-[15px] hover:bg-[#006cb7] transition-colors shadow-lg shadow-slate-200/50">
                문의하기
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={
                <>
                    <HeroSection />
                    {/* Embedded Career Counseling AI Section (Below Hero) */}
                    <CareerCounselingAI />
                    
                    <PartnerSection />
                    <div id="about"><IntroSection /></div>
                    
                    {/* Unfolding Interaction for Home Page */}
                    <div id="business"><BusinessUnfoldSection /></div>
                    
                    <div id="community"><CommunitySection /></div>
                    <BrandSection />
                </>
            } />
            
            {/* Specific Routes for Sub-pages */}
            <Route path="/about" element={<div className="pt-24"><IntroSection /><BrandSection /></div>} />
            <Route path="/service/evaluation" element={<ServiceDetail slug="evaluation" />} />
            <Route path="/service/career" element={<ServiceDetail slug="career" />} />
            <Route path="/service/ai-edu" element={<ServiceDetail slug="ai-edu" />} />
            <Route path="/service/mice" element={<ServiceDetail slug="mice" />} />
            <Route path="/service/global" element={<ServiceDetail slug="global" />} />
            <Route path="/service/mind" element={<ServiceDetail slug="mind" />} />
          </Routes>
        </main>

        {/* Global Floating Chatbot (Optional - mainly for general inquiry) */}
        <Chatbot />

        {/* Footer */}
        <footer className="relative z-10 bg-slate-900 text-slate-300 py-20 border-t border-slate-800">
           <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                 <div className="col-span-1 md:col-span-2 space-y-6">
                    <div className="flex items-center gap-2">
                       <span className="font-extrabold text-2xl text-white tracking-tighter">LIEE</span>
                       <span className="text-slate-600">|</span>
                       <span className="font-bold text-white text-lg">(주)리더스교육평가원</span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-400 max-w-md">
                       30년의 노하우와 AI 기술력으로 교육의 새로운 기준을 제시합니다.<br/>
                       고객의 성장을 돕는 든든한 파트너가 되겠습니다.
                    </p>
                 </div>
                 <div>
                    <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Family Site</h4>
                    <ul className="space-y-3 text-sm font-medium">
                       <li><a href="#" className="hover:text-[#006cb7] transition-colors">리더스마인드랩스</a></li>
                       <li><a href="#" className="hover:text-[#006cb7] transition-colors">취업사관학교</a></li>
                       <li><a href="#" className="hover:text-[#006cb7] transition-colors">한국생산성본부 파트너</a></li>
                    </ul>
                 </div>
                 <div>
                    <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Contact</h4>
                    <ul className="space-y-3 text-sm font-medium text-slate-400">
                       <li>대전 서구 둔산대로 117번길 44</li>
                       <li>Tel. 042-523-1503</li>
                       <li>Email. help@leadersedu.net</li>
                    </ul>
                 </div>
              </div>
              <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 font-medium">
                 <p>© 2024 LEADERS INSTITUTE. All rights reserved.</p>
                 <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
                    <a href="#" className="hover:text-white transition-colors">이용약관</a>
                    <a href="#" className="hover:text-white transition-colors">오시는 길</a>
                 </div>
              </div>
           </div>
        </footer>

      </div>
    </Router>
  );
};

export default App;
