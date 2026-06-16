import React from 'react';
import { useTranslation } from 'react-i18next';
import logoImg from '../assets/Group 20.svg'; // To'g'ri logotip ulandi

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto font-sans bg-white">
      {/* Logo */}
      <div className="flex items-center cursor-pointer select-none">
        <img src={logoImg} alt="FOODI" className="h-8 object-contain" />
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-10 font-semibold text-[#4A4A4A]">
        <a href="#" className="text-[#39DB4A]">{t('nav.home')}</a>
        <div className="flex items-center gap-1 cursor-pointer">{t('nav.menu')} <span className="text-[10px] text-[#39DB4A]">▼</span></div>
        <div className="flex items-center gap-1 cursor-pointer">{t('nav.services')} <span className="text-[10px] text-[#39DB4A]">▼</span></div>
        <a href="#" className="hover:text-black transition-colors">{t('nav.offers')}</a>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        {/* Language Changer */}
        <select 
          onChange={(e) => changeLanguage(e.target.value)}
          value={i18n.language ? i18n.language.substring(0, 2) : 'en'}
          className="bg-transparent border border-gray-200 rounded-xl py-1 px-2.5 text-xs font-bold outline-none cursor-pointer text-gray-700"
        >
          <option value="en">ENG</option>
          <option value="uz">UZB</option>
        </select>

        {/* Contact Button */}
        <button className="bg-[#39DB4A] hover:bg-[#32c441] text-white px-6 py-2.5 rounded-full font-semibold flex items-center gap-2 shadow-lg shadow-green-100 transition-all transform active:scale-95">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 rotate-12">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 01-7.143-7.143c-.154-.441.018-.928.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </svg>
          {t('nav.contact')}
        </button>
      </div>
    </nav>
  );
}