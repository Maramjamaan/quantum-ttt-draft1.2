import React from 'react';
import '../App.css';


const Navbar = () => {
  return (
    <header className="qt-header">
      <div className="qt-logo">Quantum TicTac</div>
      <nav className="qt-nav">
        <a href="#">Home</a>
        <a href="#">How to Play</a>
        <a href="#">Leaderboard</a>
      </nav>
    </header>
  );
};

export default Navbar;