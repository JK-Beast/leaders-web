import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, ChatRole } from '../types';

const CareerCounselingAI: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: ChatRole.Model,
      text: "안녕하세요. 리더스마인드랩스 AI 진로상담원입니다. \n취업 준비, 직무 적성, 이직 고민 등 커리어에 관한 모든 것을 물어보세요. 데이터에 기반하여 답변해 드립니다.",
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load chat count from localStorage on mount
  useEffect(() => {
    const storedCount = localStorage.getItem('leaders_ai_turn_count');
    if (storedCount && parseInt(storedCount) >= 3) {
        setIsLocked(true);
        // If locked, add a system message if it's not already there
        setMessages(prev => {
            const lastMsg = prev[prev.length - 1];
            if (lastMsg.text.includes("전문 상담이 필요합니다")) return prev;
            return [...prev, {
                role: ChatRole.Model,
                text: "무료 AI 상담 횟수(3회)가 모두 소진되었습니다.\n더 깊이 있는 진로 설계와 취업 컨설팅을 원하시면 리더스교육평가원 전문 위원에게 문의해주세요.",
                timestamp: new Date()
            }];
        });
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || isLocked) return;

    const userMessage: ChatMessage = {
      role: ChatRole.User,
      text: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Update turn count
    const currentCount = parseInt(localStorage.getItem('leaders_ai_turn_count') || '0');
    const newCount = currentCount + 1;
    localStorage.setItem('leaders_ai_turn_count', newCount.toString());

    try {
      // Pass a context hint that this is career counseling
      const responseText = await sendMessageToGemini(input);
      const botMessage: ChatMessage = {
        role: ChatRole.Model,
        text: responseText,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);

      // Check lock condition AFTER the AI responds
      if (newCount >= 3) {
          setIsLocked(true);
          setTimeout(() => {
             setMessages(prev => [...prev, {
                role: ChatRole.Model,
                text: "무료 AI 상담 횟수(3회)가 모두 소진되었습니다.\n더 깊이 있는 진로 설계와 취업 컨설팅을 원하시면 리더스교육평가원 전문 위원에게 문의해주세요.",
                timestamp: new Date()
             }]);
          }, 800); 
      }

    } catch (error) {
      const errorMessage: ChatMessage = {
        role: ChatRole.Model,
        text: "죄송합니다. 시스템 접속량이 많아 잠시 후 다시 시도해주세요.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestionChips = ["나에게 맞는 직무 찾기", "면접 1분 자기소개 팁", "NCS 준비 방법", "최근 채용 트렌드"];

  return (
    <section className="relative z-20 -mt-10 mb-20 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden border border-slate-100 flex flex-col md:flex-row h-[600px]">
        
        {/* Left Panel: Branding */}
        <div className="w-full md:w-1/3 bg-slate-900 text-white p-8 flex flex-col justify-between relative overflow-hidden">
          {/* Animated Background Effect */}
          <div className="absolute inset-0 opacity-20">
             <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(0,108,183,0.8)_0%,transparent_60%)] animate-pulse"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-4">
               <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
               <span className="text-xs font-bold tracking-[0.2em] text-slate-300 uppercase">Live System</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight">
              <span className="text-leaders-blue">Leaders</span><br/>Mind Labs AI
            </h2>
            <p className="mt-4 text-slate-400 text-sm leading-relaxed">
              30년의 교육 데이터와 AI 분석 기술이 결합된<br/>
              프리미엄 진로 컨설팅을 경험하세요.
            </p>
          </div>

          <div className="relative z-10 space-y-4">
             <div className="p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="text-xs text-slate-400 mb-1">상담 누적 데이터</div>
                <div className="text-2xl font-mono font-bold">44,022<span className="text-sm text-slate-500 ml-1">건</span></div>
             </div>
             <div className="p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="text-xs text-slate-400 mb-1">만족도</div>
                <div className="text-2xl font-mono font-bold text-leaders-blue">98.4<span className="text-sm text-slate-500 ml-1">%</span></div>
             </div>
          </div>
        </div>

        {/* Right Panel: Chat Interface */}
        <div className="w-full md:w-2/3 flex flex-col bg-slate-50 relative">
          
          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === ChatRole.User ? 'justify-end' : 'justify-start'}`}>
                {msg.role === ChatRole.Model && (
                    <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white text-xs mr-3 flex-shrink-0 mt-1">AI</div>
                )}
                <div className={`max-w-[80%] px-5 py-3 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                  msg.role === ChatRole.User 
                    ? 'bg-leaders-blue text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
                }`}>
                  {msg.text.split('\n').map((line, i) => <p key={i} className="mb-1 last:mb-0">{line}</p>)}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start">
                   <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white text-xs mr-3 flex-shrink-0">AI</div>
                   <div className="bg-white px-5 py-4 rounded-2xl rounded-tl-none border border-slate-200 flex space-x-1 items-center">
                       <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s'}}></div>
                       <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s'}}></div>
                       <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s'}}></div>
                   </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Locked State Overlay */}
          {isLocked && (
             <div className="absolute inset-x-0 bottom-0 h-40 bg-white/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-6 border-t border-slate-200 text-center animate-fade-in">
                <div className="bg-slate-100 p-3 rounded-full mb-3">
                   <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </div>
                <h4 className="font-bold text-slate-800">상담이 종료되었습니다</h4>
                <p className="text-sm text-slate-500 mb-4">전문 상담을 원하시면 아래 버튼을 눌러주세요.</p>
                <button className="px-6 py-2 bg-leaders-blue text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg">
                    (주)리더스교육평가원 문의하기
                </button>
             </div>
          )}

          {/* Input Area (Disabled when locked) */}
          <div className={`p-6 bg-white border-t border-slate-200 transition-all ${isLocked ? 'filter blur-sm pointer-events-none select-none' : ''}`}>
             {/* Suggestion Chips */}
             {!isLocked && messages.length < 3 && (
                <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                    {suggestionChips.map((chip, i) => (
                        <button 
                            key={i} 
                            onClick={() => setInput(chip)}
                            className="whitespace-nowrap px-3 py-1.5 bg-slate-100 hover:bg-leaders-light hover:text-leaders-blue rounded-full text-xs font-medium text-slate-500 transition-colors border border-transparent hover:border-blue-100"
                        >
                            {chip}
                        </button>
                    ))}
                </div>
             )}
             
             <form onSubmit={handleSend} className="relative flex items-center">
                <input 
                    type="text"
                    className="w-full bg-slate-50 border border-slate-200 rounded-full pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-leaders-blue/20 focus:border-leaders-blue transition-all"
                    placeholder="커리어에 대한 고민을 입력해주세요..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    disabled={isLocked || isLoading}
                />
                <button 
                    type="submit" 
                    className={`absolute right-2 p-2 rounded-full transition-all ${input.trim() && !isLocked ? 'bg-leaders-blue text-white shadow-md' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                    disabled={!input.trim() || isLoading || isLocked}
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
             </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CareerCounselingAI;