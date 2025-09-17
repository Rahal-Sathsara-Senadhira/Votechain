import React, { useState } from 'react';
import './App.css';
import HomePage from './pages/Home/Home';
import VotePage from './pages/Home/Vote';
import ResultsPage from './pages/Home/Results';
import BlockExplorerPage from './pages/Home/BlockExplorer';
import AboutPage from './pages/Home/About';
import Signin from './pages/Auth/SignIn';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [votes, setVotes] = useState({
    'Team Alpha': 12,
    'Team Beta': 8,
    'Team Gamma': 15,
    'Team Delta': 6
  });
  const [blockchain, setBlockchain] = useState([
    { index: 1, timestamp: '2023-05-01 10:30', data: 'Genesis Block', previousHash: '0', hash: 'a1b2c3' },
    { index: 2, timestamp: '2023-05-01 11:15', data: 'Vote: Team Alpha', previousHash: 'a1b2c3', hash: 'd4e5f6' },
    { index: 3, timestamp: '2023-05-01 12:22', data: 'Vote: Team Gamma', previousHash: 'd4e5f6', hash: 'g7h8i9' }
  ]);

  const castVote = (team) => {
    setVotes(prevVotes => ({
      ...prevVotes,
      [team]: prevVotes[team] + 1
    }));
    // Add to blockchain
    const newBlock = {
      index: blockchain.length + 1,
      timestamp: new Date().toLocaleString(),
      data: `Vote: ${team}`,
      previousHash: blockchain[blockchain.length - 1].hash,
      hash: Math.random().toString(36).substring(2, 10) // Simple hash for demo
    };
    setBlockchain([...blockchain, newBlock]);
    alert(`Vote for ${team} recorded!`);
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'vote':
        return <VotePage castVote={castVote} />;
      case 'results':
        return <ResultsPage votes={votes} />;
      case 'blocks':
        return <BlockExplorerPage blockchain={blockchain} />;
      case 'about':
        return <AboutPage />;
      case 'signin':
        return <Signin />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="logo" onClick={() => setCurrentPage('home')}>VoteChain</h1>
          <nav className="navigation">
            <button 
              className={currentPage === 'home' ? 'nav-btn active' : 'nav-btn'} 
              onClick={() => setCurrentPage('home')}
            >
              Home
            </button>
            <button 
              className={currentPage === 'vote' ? 'nav-btn active' : 'nav-btn'} 
              onClick={() => setCurrentPage('vote')}
            >
              Vote
            </button>
            <button 
              className={currentPage === 'results' ? 'nav-btn active' : 'nav-btn'} 
              onClick={() => setCurrentPage('results')}
            >
              Results
            </button>
            <button 
              className={currentPage === 'blocks' ? 'nav-btn active' : 'nav-btn'} 
              onClick={() => setCurrentPage('blocks')}
            >
              Block Explorer
            </button>
            <button 
              className={currentPage === 'about' ? 'nav-btn active' : 'nav-btn'} 
              onClick={() => setCurrentPage('about')}
            >
              About
            </button>
            <button 
              className={currentPage === 'signin' ? 'nav-btn active' : 'nav-btn'} 
              onClick={() => setCurrentPage('signin')}
            >
              Signin
            </button>
          </nav>
        </div>
      </header>
      <main className="main-content">
        {renderPage()}
      </main>
      <footer className="app-footer">
        <p>VoteChain - Secure Blockchain Voting System | © 2023 All rights reserved</p>
      </footer>
    </div>
  );
}

export default App;