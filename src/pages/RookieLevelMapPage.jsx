

import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components'; 
import { useParams, NavLink, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react'; 
import { motion } from 'framer-motion';

// --- Dependencies ---
import MapNode from '../components/MapNode'; 
import MapPath from '../components/MapPath'; 
import MOCK_MAP_DATA from '../data/mockMapData'; 
import rookieBg from '../assets/rookie_background.png'; 
// CursorIcon import removed


// --- KEYFRAME ANIMATIONS ---
const pulseGlowMode = (color) => keyframes`
  from { box-shadow: 0 0 10px ${color}; }
  to { box-shadow: 0 0 25px ${color}, 0 0 8px var(--text-default); }
`;
const neonGreenGlow = keyframes`
  from { text-shadow: 0 0 5px var(--color-rookie), 0 0 10px var(--color-rookie); }
  to { text-shadow: 0 0 10px var(--color-rookie), 0 0 20px var(--color-rookie); }
`;


// --- STYLED COMPONENTS ---

const MapPageContainer = styled.div`
  min-height: 100vh; 
  background-image: url(${rookieBg});
  background-size: cover;
  background-position: center center;
  background-attachment: fixed;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
  color: white;
  font-family: var(--font-pixel);
  padding-top: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const BackButton = styled(NavLink)`
  position: absolute;
  top: 20px;
  left: 20px;
  color: var(--color-rookie);
  z-index: 30;
  background-color: rgba(0,0,0,0.6);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
`;

const MapHeader = styled.div`
  text-align: center;
  margin-top: 20px;
  margin-bottom: 30px;
  padding: 10px 20px;
  background-color: rgba(0,0,0,0.6);
  border-bottom: 3px solid var(--color-rookie);
  z-index: 20;
`;

const ModeTitle = styled.h1`
  font-size: 3rem;
  color: var(--color-rookie);
  animation: ${neonGreenGlow} 1.5s infinite alternate;
  margin-bottom: 10px;
`;

const MapContentWrapper = styled.div`
  position: relative; 
  min-height: 1400px; 
  width: 100%;
  max-width: 900px; 
  margin-bottom: 120px; 
`;

const BottomStatusBar = styled.div`
  position: fixed; 
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  border-top: 3px solid var(--color-rookie);
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 10px 0;
  z-index: 100;
  box-shadow: 0 -5px 20px rgba(0, 255, 0, 0.3);
`;

const StatItem = styled.div`
  text-align: center;
  color: var(--color-rookie);
  border: 2px solid var(--color-rookie);
  padding: 6px 12px;
  border-radius: 5px;
  box-shadow: 0 0 8px var(--color-rookie);
  min-width: 100px;
  
  span:first-child { 
    display: block;
    font-size: 1.8rem;
    font-weight: bold;
    line-height: 1;
    margin-bottom: 3px;
    text-shadow: 0 0 10px var(--color-rookie);
  }
  span:last-child { 
    display: block;
    font-size: 1rem;
    text-transform: uppercase;
  }
`;

const TotalLevelsStatItem = styled(StatItem)`
  border: none;
  box-shadow: none;
  background-color: transparent;
  position: relative; 
  padding: 8px 25px; 

  .total-count {
    background-color: white; 
    border-radius: 5px;
    padding: 5px 10px;
    color: black; 
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 5px;
    box-shadow: 0 0 5px white;
  }

  span:first-child { 
    display: none; 
  }

  span:last-child {
    margin-top: 5px; 
    font-size: 1rem;
    color: var(--color-rookie);
  }
`;

const PlayButtonContainer = styled.div`
    position: fixed; 
    bottom: 80px; 
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
`;


// --- Main Component ---
const LevelMapPage = () => {
    // Hooks and State
    const { mode } = useParams(); 
    const navigate = useNavigate();

    const [mapData, setMapData] = useState(null); 
    const [loading, setLoading] = useState(true);
    const [selectedLevel, setSelectedLevel] = useState(null);
    const currentMode = mode || 'rookie'; 

    // DYNAMIC DATA FETCHING/FILTERING EFFECT
    useEffect(() => {
        const fetchMapData = () => {
            setLoading(true);
            
            const allLevels = MOCK_MAP_DATA.levels;
            const modeLevels = allLevels.filter(level => level.difficulty === currentMode);
            
            const filteredLevelData = MOCK_MAP_DATA.user_progress.level_data.filter(
                data => modeLevels.some(level => level.id === data.level_id)
            );
            
            // SIMULATE API delay
            setTimeout(() => {
                setMapData({
                    levels: modeLevels, 
                    user_progress: MOCK_MAP_DATA.user_progress
                }); 
                setLoading(false);
            }, 500);
        };

        fetchMapData();
        
    }, [mode]); 

    // Handlers
    const handleLevelSelect = (level) => { setSelectedLevel(level); };
    const handlePlayClick = () => { if (selectedLevel) { navigate(`/play/${selectedLevel.id}`); } };

    // --- RENDER LOGIC ---
    if (loading || !mapData) {
        return (
            <MapPageContainer style={{ justifyContent: 'center', alignItems: 'center' }}>
                LOADING {currentMode.toUpperCase()} MISSION DATA...
            </MapPageContainer>
        );
    }

    const { levels, user_progress } = mapData;
    const highestLevelId = user_progress.highest_level_id;
    const completedLevelsSet = new Set(user_progress.completed_levels);
    
    // Stats calculation
    const totalCompleted = levels.filter(l => completedLevelsSet.has(l.id)).length;
    const totalStars = user_progress.level_data.reduce((acc, curr) => acc + curr.stars, 0);
    const currentLevelDisplay = selectedLevel ? selectedLevel.id : (highestLevelId + 1);
    const totalLevelsInMode = levels.length;

    return (
        <MapPageContainer>
            <BackButton to="/modes">
                <ChevronLeft size={30} />
            </BackButton>

            {/* Top Navigation Bar is removed from the design */}

            <MapHeader $mode={currentMode}>
                <ModeTitle $mode={currentMode}>ROOKIE MODE</ModeTitle>
                <p style={{fontSize: '1rem', color: '#eee'}}>START YOUR JOURNEY. BASIC PHISHING SCENARIOS.<br/> PERFECT FOR CYBER NEWBIES.</p>
                <p style={{fontSize: '1.2rem', color: 'white', marginTop: '20px'}}>SELECT YOUR LEVEL</p>
            </MapHeader>
            
            <MapContentWrapper>
                {/* 🚨 Cursor Icon Rendering Block is Permanently Removed 🚨 */}

                {/* Render Paths */}
                <MapPath 
                    levels={levels} 
                    userProgress={user_progress} 
                    mode={currentMode} 
                />

                {/* Render Nodes */}
                {levels.map(level => {
                    const isLocked = level.id > highestLevelId;
                    const isCompleted = completedLevelsSet.has(level.id);
                    
                    const userLevelProgress = user_progress.level_data.find(d => d.level_id === level.id);
                    const starRating = userLevelProgress ? userLevelProgress.stars : 0; 

                    return (
                        <MapNode
                            key={level.id}
                            levelId={level.id}
                            top={`${level.top}px`} 
                            left={`${level.left}px`}
                            isLocked={isLocked}
                            isCompleted={isCompleted}
                            starRating={starRating}
                            onSelect={() => handleLevelSelect(level)} 
                            isSelected={selectedLevel?.id === level.id}
                            mode={currentMode} 
                        />
                    );
                })}
            </MapContentWrapper>

            {/* Play Button */}
            {selectedLevel && (
                <PlayButtonContainer>
                    <button onClick={handlePlayClick} style={{backgroundColor: 'var(--color-rookie)', padding: '15px 35px', border: 'none', color: 'black', fontFamily: 'inherit'}}>
                        START CHALLENGE: LEVEL {selectedLevel.id}
                    </button>
                </PlayButtonContainer>
            )}
            
            {/* Bottom Fixed Panel */}
            <BottomStatusBar>
                <StatItem>
                    <span>{totalCompleted}</span> <span>COMPLETED</span>
                </StatItem>
                
                {/* TOTAL Levels Stat (Centerpiece) */}
                <TotalLevelsStatItem>
                    <div className="total-count">
                       <span>{totalLevelsInMode}</span>
                    </div>
                    <span>TOTAL</span>
                </TotalLevelsStatItem>

                <StatItem>
                    <span>{totalStars}</span> <span>STARS</span>
                </StatItem>
            </BottomStatusBar>

        </MapPageContainer>
    );
};

export default LevelMapPage;