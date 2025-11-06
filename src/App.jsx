 

import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import components 
import NavigationBar from './components/NavigationBar'; 
import HomePage from './pages/HomePage'; 
import ModeSelectionPage from './pages/ModeSelectionPage'; 

import GamePanel from './pages/GamePanel'; 
import ProfilePage from './pages/ProfilePage';
import AchievementsPage from './pages/AchievementsPage';
import LeaderboardPage from './pages/LeaderboardPage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import RookieLevelMapPage from './pages/RookieLevelMapPage';
import EliteLevelMapPage from './pages/EliteLevelMapPage';
import LegendaryLevelMapPage from './pages/LegendaryLevelMapPage';




function App() {
  return (
    <Router>
      <NavigationBar />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        
        <Route path="/modes" element={<ModeSelectionPage />} /> 
       <Route path="/map/rookie" element={<RookieLevelMapPage />} />
       <Route path="/map/elite" element={<EliteLevelMapPage />} />
       <Route path="/map/legendary" element={<LegendaryLevelMapPage />} />

        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />

        <Route path="/play/:levelId" element={<GamePanel />} /> 
      </Routes>
    </Router>
  );
}
export default App;