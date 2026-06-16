import React from 'react';
import { useTranslation } from 'react-i18next';
import girlImg from '../assets/Intersect.svg'; // Aynan sendagi rasm fayli ulandi

export default function Hero() {
  const { t } = useTranslation();

  return (
    <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center font-sans overflow-hidden">
      
      {/* Chap tomon */}
      <div className="space-y-8 max-w-xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#1E1E1E] leading-[1.15]">
          {t('hero.title1')} <br />
          {t('hero.title2')} <br />
          <span className="text-[#39DB4A]">{t('hero.title3')}</span>
        </h1>
        
        <p className="text-[#555555] text-lg font-medium leading-relaxed max-w-lg">
          {t('hero.subtitle')}
        </p>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <button className="bg-[#39DB4A] hover:bg-[#32c441] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl shadow-green-200 transition-all transform active:scale-95">
            {t('hero.orderNow')}
          </button>
          
          <button className="flex items-center gap-4 text-[#4A4A4A] font-semibold text-lg hover:text-black transition-colors group">
            <span>{t('hero.watchVideo')}</span>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 text-black ml-1">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* O'ng tomon */}
      <div className="relative flex justify-center items-center lg:justify-end">
        <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[460px] lg:h-[460px] bg-[#39DB4A] rounded-full flex items-end justify-center overflow-visible shadow-2xl shadow-green-100">
          
          {/* Qizcha rasmi */}
          <img 
            src={girlImg} 
            alt="Delicious food" 
            className="absolute bottom-0 w-[105%] max-w-none h-auto z-10 select-none object-cover pointer-events-none"
          />

          {/* Floating Badge */}
          <div className="absolute top-10 -left-6 bg-white px-4 py-2 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-2 z-20 animate-bounce" style={{ animationDuration: '3s' }}>
            <span className="text-red-500 font-bold text-xs sm:text-sm whitespace-nowrap">
              {t('hero.badge')}
            </span>
          </div>
          
        </div>
      </div>

    </div>
  );
}