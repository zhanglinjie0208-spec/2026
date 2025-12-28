
import React, { useEffect, useState } from 'react';

interface NewYearCardProps {
  nickname: string;
}

const NewYearCard: React.FC<NewYearCardProps> = ({ nickname }) => {
  const [active, setActive] = useState(false);
  useEffect(() => { setActive(true); }, []);

  return (
    <div className={`
      w-full transition-all duration-[1.5s] cubic-bezier(0.2, 1, 0.3, 1) transform flex flex-col items-center
      ${active ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'}
    `}>
      <div className="digit-card p-8 md:p-16 rounded-[2rem] md:rounded-[3.5rem] w-full text-center relative overflow-hidden max-w-sm md:max-w-md landscape:p-6 landscape:rounded-[1.5rem]">
        {/* 内部环境光 */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="text-4xl md:text-6xl mb-4 md:mb-12 animate-pulse">✨</div>
          <h2 className="text-white text-3xl md:text-6xl font-black tracking-tighter leading-none mb-4 md:mb-10">
            2026<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-white font-extralight italic text-2xl md:text-4xl">
              New Beginning
            </span>
          </h2>
          
          <div className="h-[0.5px] w-12 md:w-24 bg-white/10 mx-auto mb-4 md:mb-10" />
          
          <div className="space-y-1 md:space-y-4 mb-6 md:mb-14 px-2">
            <p className="text-slate-400 text-[8px] md:text-xs tracking-[0.4em] uppercase">Dear</p>
            <p className="text-white text-lg md:text-2xl font-light tracking-tight">{nickname}</p>
            <p className="text-slate-400 text-[10px] md:text-sm font-light leading-relaxed pt-2 italic landscape:hidden">
              “ 往事不回头，未来不将就。<br/>愿你眼中有光，心中有海。”
            </p>
          </div>
          
          <button 
            onClick={() => window.location.reload()}
            className="group relative px-6 md:px-12 py-3 md:py-5 bg-white text-slate-900 text-[8px] md:text-[10px] font-black tracking-[0.4em] uppercase rounded-full transition-all hover:bg-blue-50 active:scale-95"
          >
            Re-Imagine
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewYearCard;
