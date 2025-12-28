import React, { useState, useEffect, useCallback } from 'react';
import { TimeLeft } from './types';
import CountdownCard from './components/CountdownCard';
import NewYearCard from './components/NewYearCard';

const TARGET_DATE = new Date('2026-01-01T00:00:00').getTime();

const BLESSINGS = [
  "旧事归于尽，来年依旧迎花开",
  "凛冬散尽，星河长明，万事顺遂",
  "愿新年，胜旧年，常安宁，多喜乐",
  "生活明朗，万物可爱，未来可期",
  "跨越星河，愿你所见皆温柔"
];

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: false });
  const [particles, setParticles] = useState<any[]>([]);
  const [nickname, setNickname] = useState<string>('亲爱的朋友');
  const [isEditing, setIsEditing] = useState(false);
  const [blessingIdx, setBlessingIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const diff = TARGET_DATE - now;
      if (diff <= 0) {
        setTimeLeft(prev => ({ ...prev, isFinished: true }));
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        isFinished: false,
      });
    }, 1000);
    
    const bTimer = setInterval(() => setBlessingIdx(i => (i + 1) % BLESSINGS.length), 7000);
    
    return () => {
      clearInterval(timer);
      clearInterval(bTimer);
    };
  }, []);

  const toggleFullscreen = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        const orientation = screen.orientation as any;
        if (orientation && orientation.lock) {
          await orientation.lock('landscape').catch(() => {
            console.log('Orientation lock not supported');
          });
        }
      } else {
        await document.exitFullscreen();
        const orientation = screen.orientation as any;
        if (orientation && orientation.unlock) {
          orientation.unlock();
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const spawnParticles = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    const newBurst = Array.from({ length: 4 }).map(() => ({
      id: Math.random(),
      x: clientX,
      y: clientY,
      tx: (Math.random() - 0.5) * 120 + 'px',
      ty: (Math.random() - 0.5) * 120 + 'px',
      size: Math.random() * 2 + 1 + 'px'
    }));

    setParticles(prev => [...prev.slice(-15), ...newBurst]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newBurst.find(nb => nb.id === p.id)));
    }, 800);
  }, []);

  return (
    <div 
      id="app-root" 
      onMouseDown={spawnParticles} 
      onTouchStart={spawnParticles} 
      className="relative overflow-hidden w-full h-full flex flex-col items-center justify-center bg-transparent"
    >
      {/* 这里的 decor 现在跟随 app-root 一起旋转 */}
      <div className="scanline"></div>
      <div className="rhythm-lines">
        <div className="line-pulse-v" style={{ left: '20%', animationDelay: '0s' }}></div>
        <div className="line-pulse-v" style={{ left: '60%', animationDelay: '-4s' }}></div>
        <div className="line-wave-h" style={{ top: '30%', animationDelay: '-2s' }}></div>
        <div className="line-wave-h" style={{ top: '70%', animationDelay: '-9s' }}></div>
      </div>
      <div className="background-decor"></div>

      {/* 粒子交互 */}
      {particles.map(p => (
        <div key={p.id} className="stardust" style={{ left: p.x, top: p.y, width: p.size, height: p.size, '--tx': p.tx, '--ty': p.ty } as any} />
      ))}

      <div className="relative z-10 w-full max-w-6xl h-full flex flex-col items-center overflow-hidden">
        {!timeLeft.isFinished ? (
          <>
            {/* Header: 在横屏模式下需要压缩 padding 以确保垂直空间 */}
            <header className="flex flex-col items-center text-center pt-6 md:pt-14 shrink-0">
              <span className="text-[10px] tracking-[1.8em] text-cyan-400/40 font-bold uppercase mb-2">CHRONOCORE v5.5</span>
              <div className="flex flex-col items-center">
                {isEditing ? (
                  <input
                    autoFocus
                    className="bg-transparent border-b border-cyan-400/50 text-white text-3xl md:text-7xl font-extralight text-center w-full max-w-sm focus:outline-none"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    onBlur={() => setIsEditing(false)}
                    onKeyDown={(e) => e.key === 'Enter' && setIsEditing(false)}
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <h1 
                    className="art-text text-4xl md:text-8xl font-extralight tracking-tighter cursor-pointer px-6 transition-all active:scale-95 py-1" 
                    onClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
                  >
                    {nickname}
                  </h1>
                )}
                {/* 装饰线 */}
                <div className="w-10 h-[0.5px] bg-cyan-400/30 mt-3 md:mt-6 blur-[0.2px]"></div>
              </div>
            </header>

            {/* Main Content: 核心倒计时卡片 */}
            <main className="w-full flex-1 flex items-center justify-center px-4 overflow-hidden">
              <div className="grid grid-cols-4 gap-3 sm:gap-6 md:gap-14 w-full max-w-5xl place-items-center">
                <CountdownCard value={timeLeft.days} label="DAYS" />
                <CountdownCard value={timeLeft.hours} label="HOURS" />
                <CountdownCard value={timeLeft.minutes} label="MINUTES" />
                <CountdownCard value={timeLeft.seconds} label="SECONDS" />
              </div>
            </main>

            {/* Footer: 祝福语区域，使用 margin-bottom 确保不被底部遮挡 */}
            <footer className="w-full flex flex-col items-center space-y-2 md:space-y-4 shrink-0 pb-6 md:pb-12">
              <div className="h-8 md:h-12 flex items-center justify-center">
                <p className="blessing-text text-xs md:text-2xl font-extralight italic text-center px-4 md:px-8 transition-all duration-1000 opacity-90 leading-relaxed">
                  “ {BLESSINGS[blessingIdx]} ”
                </p>
              </div>
              <div className="flex gap-2 md:gap-4">
                {BLESSINGS.map((_, i) => (
                  <div key={i} className={`h-[1px] transition-all duration-1000 ${i === blessingIdx ? 'w-8 md:w-20 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)]' : 'w-2 bg-white/10'}`} />
                ))}
              </div>
            </footer>
          </>
        ) : (
          <NewYearCard nickname={nickname} />
        )}
      </div>

      {/* 极简状态指示器 */}
      <div className="fixed bottom-6 left-6 hidden md:block opacity-30">
         <div className="text-[10px] font-bold text-cyan-400 tracking-[0.5em] uppercase flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
            SYNCHRONIZED
         </div>
      </div>
      
      {/* 全屏切换按钮 */}
      <div className="fixed bottom-6 right-6 z-[200]">
        <button 
          onClick={toggleFullscreen} 
          className="p-3 md:p-4 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-3xl hover:bg-white/[0.08] transition-all group active:scale-90 shadow-2xl"
          title="切换全屏横屏"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6 text-white/30 group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5M20 8V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5M20 16v4m0 0h-4m4 0l-5-5" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default App;