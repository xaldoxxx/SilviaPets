
import React from 'react';
import { ShoppingCart } from 'lucide-react';

function Header() {
  return (
    <header className="w-full z-50 golden-bar shadow-md relative">
      <a 
        href="https://menu.fu.do/delibarfpatagonia"
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full hover:brightness-105 transition-all duration-200 active:scale-[0.99]"
        aria-label="Hacé tu pedido online - Ver carrito de compras"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center py-1 relative">
            <span className="text-sm md:text-base font-semibold tracking-wide leading-none">
              Hacé tu pedido online
            </span>
            <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 absolute right-0" />
          </div>
        </div>
      </a>
    </header>
  );
}

export default Header;
