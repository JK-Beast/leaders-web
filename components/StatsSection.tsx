import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { id: 1, label: '누적 상담 인원', value: 44022, suffix: '명' },
  { id: 2, label: '교육 만족도', value: 98.4, suffix: '%' },
  { id: 3, label: '파트너 기업/기관', value: 550, suffix: '+' },
  { id: 4, label: '교육 업력', value: 30, suffix: '년' },
];

const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    
    const elements = sectionRef.current.querySelectorAll('.stat-value');
    
    elements.forEach((el) => {
        const endValue = parseFloat(el.getAttribute('data-value') || '0');
        gsap.fromTo(el, 
            { innerText: 0 }, 
            {
                innerText: endValue,
                duration: 2,
                ease: 'power2.out',
                snap: { innerText: 0.1 }, // Snap to decimal for percentage
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    once: true,
                },
                onUpdate: function() {
                    const val = parseFloat(this.targets()[0].innerText);
                    // Format appropriately (integers vs float)
                    if (Number.isInteger(endValue)) {
                        this.targets()[0].innerText = Math.floor(val).toLocaleString();
                    } else {
                        this.targets()[0].innerText = val.toFixed(1);
                    }
                }
            }
        );
    });

  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-leaders-light border-y border-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-blue-100/50">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center px-4 group">
              <div className="text-4xl md:text-6xl font-black text-leaders-blue mb-2 font-mono tabular-nums flex justify-center items-baseline transform group-hover:scale-110 transition-transform duration-500">
                <span className="stat-value" data-value={stat.value}>0</span>
                <span className="text-2xl md:text-3xl ml-1 text-slate-400 font-sans">{stat.suffix}</span>
              </div>
              <p className="text-slate-600 font-bold uppercase tracking-wide text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
