import React from 'react';
import ProductSection from '../components/ProductSection';

const Menu = ({ onAddToCart }) => {
  return (
    <div className="pt-24 pb-12 min-h-[calc(100vh-200px)] bg-slate-50">
      <ProductSection onAddToCart={onAddToCart} />
    </div>
  );
};

export default Menu;
