import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import eggSaladImg from '../assets/Egg salad.svg'; // Sendagi SVG rasm ulandi

// 3ta bir xil taom kartochkasi Figmadagi ma'lumotlar bilan
const dishes = [
  { id: 1, name: 'Egg vegi salad', price: '23.00', rating: '4.5', desc: 'Description of the item' },
  { id: 2, name: 'Egg vegi salad', price: '23.00', rating: '4.5', desc: 'Description of the item' },
  { id: 3, name: 'Egg vegi salad', price: '23.00', rating: '4.5', desc: 'Description of the item' },
];

export default function SpecialDishes() {
  const { t } = useTranslation();
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 1.5 : scrollLeft + clientWidth / 1.5;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-16 font-sans select-none">
      
      {/* Sarlavha va Navigatsiya (Strelkalar) */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
        <div>
          <span className="text-[#FF6868] text-xs sm:text-sm font-bold uppercase tracking-[0.2em] block mb-3">
            {t('special.subtitle')}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#000000] max-w-md leading-[1.2]">
            {t('special.title')}
          </h2>
        </div>
        
        {/* Dumaloq strelka tugmalari */}
        <div className="flex gap-4 mt-6 sm:mt-0">
          <button 
            onClick={() => scroll('left')} 
            className="w-14 h-14 rounded-full bg-[#EFEFEF] hover:bg-gray-200 text-[#000000] flex items-center justify-center text-2xl font-semibold transition-colors outline-none"
          >
            ‹
          </button>
          <button 
            onClick={() => scroll('right')} 
            className="w-14 h-14 rounded-full bg-[#39DB4A] hover:bg-[#32c441] text-white flex items-center justify-center text-2xl font-semibold transition-colors shadow-lg shadow-green-100 outline-none"
          >
            ›
          </button>
        </div>
      </div>

      {/* Kartochkalar paneli */}
      <div 
        ref={scrollRef} 
        className="flex gap-8 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth scrollbar-none"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {dishes.map((dish) => (
          <div 
            key={dish.id} 
            className="min-w-[290px] sm:min-w-[330px] flex-1 bg-white rounded-[40px] p-8 shadow-xl shadow-gray-100/70 border border-gray-50 flex flex-col relative snap-start group"
          >
            {/* O'ng yuqori burchakdagi Dumaloq Like/Yurakcha tugmasi */}
            <div className="absolute top-0 right-0 bg-[#39DB4A] p-4 rounded-tr-[40px] rounded-bl-[28px] text-white cursor-pointer hover:bg-red-500 transition-colors z-20 flex items-center justify-center w-14 h-14">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>

            {/* Markazlashtirilgan Katta Rasm (Sendagi Egg salad.svg) */}
            <div className="w-full h-48 flex items-center justify-center my-4 transform group-hover:scale-105 transition-transform duration-300">
              <img src={eggSaladImg} alt={dish.name} className="h-full object-contain pointer-events-none select-none" />
            </div>

            {/* Taom nomi */}
            <h3 className="font-extrabold text-[#000000] text-2xl mb-1 mt-2">
              {dish.name}
            </h3>
            
            {/* Taom tavsifi */}
            <p className="text-gray-400 text-sm font-medium mb-6">
              {t('special.desc')}
            </p>

            {/* Pastki qism: Narx va Reyting */}
            <div className="flex justify-between items-center mt-auto">
              <span className="text-2xl font-black text-[#000000]">
                <span className="text-[#FF6868] text-base font-bold">$</span>{dish.price}
              </span>
              
              <div className="flex items-center gap-1.5 font-bold text-[#000000] text-lg">
                <span className="text-[#FFE600] text-2xl leading-none">★</span>
                <span>{dish.rating}</span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}