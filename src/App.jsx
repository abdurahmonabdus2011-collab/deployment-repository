import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import SpecialDishes from './components/SpecialDishes'; // Yangi komponentni import qildik
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Categories />
      <SpecialDishes /> {/* Shu yerga qo'shdik */}
      <Footer />
    </div>
  );
}