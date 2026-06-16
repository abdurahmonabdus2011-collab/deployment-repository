import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Categories() {
  const { t } = useTranslation();

  const items = [
    { id: 1, key: 'mainDish', count: '86', icon: '🍔', bg: 'bg-[#C1F1C6]' },
    { id: 2, key: 'breakFast', count: '12', icon: '🥪', bg: 'bg-[#C1F1C6]' },
    { id: 3, key: 'dessert', count: '48', icon: '🍨', bg: 'bg-[#C1F1C6]' },
    { id: 4, key: 'browseAll', count: '255', icon: '🍹', bg: 'bg-[#C1F1C6]' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 py-20 text-center font-sans">
      <span className="text-[#FF6868] text-sm font-bold uppercase tracking-widest block mb-3">
        {t('categories.subtitle')}
      </span>
      <h2 className="text-3xl md:text-5xl font-black text-[#1E1E1E] mb-12">
        {t('categories.title')}
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
        {items.map((item) => (
          <div 
            key={item.id} 
            className="bg-white rounded-[32px] p-6 shadow-xl shadow-gray-100/70 border border-gray-50 flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-105 hover:shadow-2xl hover:shadow-green-100/50 group"
          >
            <div className={`w-24 h-24 ${item.bg} rounded-full flex items-center justify-center text-4xl mb-6 shadow-inner transform group-hover:rotate-12 transition-transform`}>
              {item.icon}
            </div>
            
            <h3 className="font-bold text-[#1E1E1E] text-lg sm:text-xl mb-2">
              {t(`categories.${item.key}`)}
            </h3>
            
            <span className="text-gray-400 font-medium text-sm">
              ({item.count} {item.key === 'browseAll' ? t('categories.items') : t('categories.dishes')})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}