import React from 'react';
import Hero from '../components/Hero';
import ProductSection from '../components/ProductSection';

const Home = ({ onAddToCart }) => {
  return (
    <>
      <Hero />
      <ProductSection onAddToCart={onAddToCart} />
    </>
  );
};

export default Home;
