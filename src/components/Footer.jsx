import React from 'react';
import { useTranslation } from 'react-i18next';
import logoImg from '../assets/Group 20.svg'; // Logotiping yo'li

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        <div className="space-y-6">
          <img src={logoImg} alt="FOODI" className="h-8 object-contain" />
          <p className="text-[#555555] font-medium leading-relaxed max-w-xs">
            {t('footer.desc')}
          </p>
        </div>

        <div>
          <h4 className="font-bold text-[#1E1E1E] text-lg mb-6">{t('footer.linksTitle')}</h4>
          <ul className="space-y-4 font-medium text-[#4A4A4A]">
            <li><a href="#" className="hover:text-[#39DB4A] transition-colors">{t('footer.about')}</a></li>
            <li><a href="#" className="hover:text-[#39DB4A] transition-colors">{t('footer.events')}</a></li>
            <li><a href="#" className="hover:text-[#39DB4A] transition-colors">{t('footer.blogs')}</a></li>
            <li><a href="#" className="hover:text-[#39DB4A] transition-colors">{t('footer.faq')}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#1E1E1E] text-lg mb-6">{t('footer.menuTitle')}</h4>
          <ul className="space-y-4 font-medium text-[#4A4A4A]">
            <li><a href="#" className="hover:text-[#39DB4A] transition-colors">{t('nav.home')}</a></li>
            <li><a href="#" className="hover:text-[#39DB4A] transition-colors">{t('footer.offers')}</a></li>
            <li><a href="#" className="hover:text-[#39DB4A] transition-colors">{t('footer.menus')}</a></li>
            <li><a href="#" className="hover:text-[#39DB4A] transition-colors">{t('footer.reservation')}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#1E1E1E] text-lg mb-6">{t('footer.contactTitle')}</h4>
          <ul className="space-y-4 font-medium text-[#4A4A4A]">
            <li className="hover:text-[#39DB4A] cursor-pointer">example@email.com</li>
            <li className="hover:text-[#39DB4A] cursor-pointer">+64 958 248 966</li>
            <li className="hover:text-[#39DB4A] cursor-pointer">Social media</li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-8 pt-8 border-t border-gray-50 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#39DB4A] text-white rounded-full flex items-center justify-center font-bold cursor-pointer hover:scale-110 transition-transform">f</div>
          <div className="w-10 h-10 bg-[#EDFBF0] text-black rounded-full flex items-center justify-center font-bold cursor-pointer hover:scale-110 transition-transform">in</div>
          <div className="w-10 h-10 bg-[#EDFBF0] text-black rounded-full flex items-center justify-center font-bold cursor-pointer hover:scale-110 transition-transform">tw</div>
          <div className="w-10 h-10 bg-[#EDFBF0] text-black rounded-full flex items-center justify-center font-bold cursor-pointer hover:scale-110 transition-transform">yt</div>
        </div>

        <span className="text-gray-400 font-medium text-sm text-center sm:text-left">
          Copyright © 2026 Dscode | {t('footer.rights')}
        </span>
      </div>
    </footer>
  );
}