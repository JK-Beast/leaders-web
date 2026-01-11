import React, { useEffect, useState, useRef } from 'react';
import { StatItem } from '../types';

const stats: StatItem[] = [
  { id: '1', label: '누적 상담 인원', value: 44022, suffix: '명' },
  { id: '2', label: '교육 만족도', value: 98.4, suffix: '%', decimals: 1 },
  { id: '3', label: '파트너 기업', value: 150, suffix: '+', decimals: 0 },
  { id: '4', label: '교육 업력', value: 30, suffix: '년', decimals: 0 },
];

const Counter: React.FC<{ item: StatItem }> = ({ item }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const end = item.value;
          const duration = 2000;
          const incrementTime = 20;
          const steps = duration / incrementTime;
          const increment = end / steps;

          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, incrementTime);
        }
      },
      { threshold: 0.1 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, [item.value]);

  return (
    <div ref={nodeRef} className="text-center p-6 border-r last:border-r-0 border-slate-200">
      <div className="text-4xl md:text-5xl font-black text-leaders-blue mb-2 font-mono">
        {count.toFixed(item.decimals || 0)}
        <span className="text-2xl md:text-3xl text-slate-400 ml-1 font-sans font-medium">{item.suffix}</span>
      </div>
      <div className="text-slate-600 text-sm md:text-base font-bold uppercase tracking-wider">{item.label}</div>
    </div>
  );
};

const PerformanceSection: React.FC = () => {
  return (
    <div className="w-full bg-white border-y border-slate-200 relative z-10 shadow-sm">
      <div className="max-w-7xl mx-auto py-16">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(stat => <Counter key={stat.id} item={stat} />)}
         </div>
      </div>
    </div>
  );
};

export default PerformanceSection;
