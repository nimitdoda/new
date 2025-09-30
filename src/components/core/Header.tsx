import React from 'react';

const Header = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-panel-background border-b border-border-color">
      <div className="text-2xl font-bold text-accent">
        threeninty
      </div>
      <nav>
        <ul className="flex space-x-4">
          <li><a href="#" className="hover:text-accent">Features</a></li>
          <li><a href="#" className="hover:text-accent">Changelog</a></li>
          <li><a href="#" className="hover:text-accent">FAQ</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;