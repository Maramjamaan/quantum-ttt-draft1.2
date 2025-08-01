import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import Rules from './components/Rules';
import Leaderboard from './components/Leaderboard';
import Footer from './components/Footer';
import GameBoard from "./components/GameBoard";

function App() {

  return (
    <Router>
      <div id="root">
        <div className="main-content">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/game" element={<GameBoard />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;