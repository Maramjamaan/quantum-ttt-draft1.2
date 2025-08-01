import React from 'react';
import '../App.css';
import Footer from './Footer';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate(); // ✅ initialize navigate!

  return (
    <div className="home-container">
      <section className="qt-hero">
        <h2 className="main-title">
          <span className="gradient-text">QUANTUM TIC–TAC–TOE</span>
        </h2>
        <p className="description">
          Dive into the thrilling world of quantum logic, where every move defies
          certainty! Navigate entangled strategies and unpredictable outcomes in a
          game that thinks beyond classical limits.
        </p>

        <main className="app-main">
          <h2>Play Tic Tac Toe... With a Quantum Twist!</h2>
          <p>Superposition, entanglement, and triple outcomes — all in one game.</p>
          <button className="play-button" onClick={() => navigate("/game")}>
            Play Now
          </button>
        </main>
      </section>
    </div>
  );
};

export default HomePage;
