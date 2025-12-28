
import React, { useEffect, useState } from 'react';

interface CountdownCardProps {
  value: number;
  label: string;
}

const CountdownCard: React.FC<CountdownCardProps> = ({ value, label }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (value !== displayValue) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setDisplayValue(value);
        setIsAnimating(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [value, displayValue]);

  return (
    <div className="flex flex-col items-center w-full group">
      {/* 优化边框：强化线条质感 */}
      <div className="digit-card relative w-full aspect-square max-w-[120px] sm:max-w-[150px] md:max-w-[200px] flex items-center justify-center rounded-[2rem] md:rounded-[3.5rem] transition-all duration-700 overflow-hidden border border-white/[0.05] group-hover:border-cyan-400/50">
        
        {/* 背景渐变 */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-cyan-500/[0.04] opacity-50" />
        
        {/* 四角装饰线条 */}
        <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-cyan-400/20 group-hover:border-cyan-400/80 transition-all duration-500 z-30" />
        <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-cyan-400/20 group-hover:border-cyan-400/80 transition-all duration-500 z-30" />
        <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-cyan-400/20 group-hover:border-cyan-400/80 transition-all duration-500 z-30" />
        <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-cyan-400/20 group-hover:border-cyan-400/80 transition-all duration-500 z-30" />

        {/* 内部精细刻度装饰 */}
        <div className="absolute inset-3 border border-white/[0.02] rounded-[1.8rem] md:rounded-[3.2rem] z-10 pointer-events-none" />
        
        {/* 数字：采用更细腻的渐变 */}
        <div className={`
          text-[clamp(44px,12vw,100px)] md:text-[110px] font-extralight tracking-tighter transition-all duration-500 z-10
          ${isAnimating ? 'opacity-0 scale-90 blur-xl' : 'opacity-100 scale-100 blur-0'}
        `}
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 10%, #E0F2FE 50%, #A5F3FC 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: `drop-shadow(0 0 15px rgba(165, 243, 252, 0.4))`,
        }}>
          {displayValue.toString().padStart(2, '0')}
        </div>
      </div>
      
      {/* 标签 */}
      <div className="flex flex-col items-center mt-3 md:mt-5">
        <span className="text-[9px] md:text-[12px] font-bold tracking-[0.5em] md:tracking-[1em] text-cyan-400/40 uppercase pl-1 transition-all duration-500 group-hover:text-cyan-400/90">
          {label}
        </span>
        <div className="w-4 h-[1px] bg-cyan-400/10 mt-1 transition-all group-hover:w-12 group-hover:bg-cyan-400/50"></div>
      </div>
    </div>
  );
};

export default CountdownCard;
