

import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components'; 
import { useParams, NavLink, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react'; 
import { motion } from 'framer-motion';

// --- Dependencies ---
import MapNode from '../components/MapNode'; 
import MapPath from '../components/MapPath'; 
import MOCK_MAP_DATA from '../data/mockMapData'; 

// Import the blue background image for Elite Mode
import eliteBg from '../assets/elite_background.png'; 


// --- THEME COLOR DEFINITION (BLUE) ---
// Define the Elite Mode primary color
const ELITE_COLOR = '#00FFFF'; // Cyan/Aqua for Elite Mode


// --- KEYFRAME ANIMATIONS ---
const pulseGlowMode = (color) => keyframes`
  from { box-shadow: 0 0 10px ${color}; }
  to { box-shadow: 0 0 25px ${color}, 0 0 8px var(--text-default); }
`;
const neonBlueGlow = keyframes` // Adjusted for blue
  from { text-shadow: 0 0 5px ${ELITE_COLOR}, 0 0 10px ${ELITE_COLOR}; }
  to { text-shadow: 0 0 10px ${ELITE_COLOR}, 0 0 20px ${ELITE_COLOR}; }
`;


// --- STYLED COMPONENTS ---

const MapPageContainer = styled.div`
  min-height: 100vh; 
  background-image: url(${eliteBg}); // Use Elite background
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
  color: ${ELITE_COLOR}; // Elite color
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
  border-bottom: 3px solid ${ELITE_COLOR}; // Elite color
  z-index: 20;
`;

const ModeTitle = styled.h1`
  font-size: 3rem;
  color: ${ELITE_COLOR}; // Elite color
  animation: ${neonBlueGlow} 1.5s infinite alternate; // Blue glow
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
  border-top: 3px solid ${ELITE_COLOR}; // Elite color
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 10px 0;
  z-index: 100;
  box-shadow: 0 -5px 20px rgba(0, 255, 255, 0.3); // Blue glow for status bar
`;

const StatItem = styled.div`
  text-align: center;
  color: ${ELITE_COLOR}; // Elite color
  border: 2px solid ${ELITE_COLOR}; // Elite color
  padding: 6px 12px;
  border-radius: 5px;
  box-shadow: 0 0 8px ${ELITE_COLOR}; // Elite color
  min-width: 100px;
  
  span:first-child { 
    display: block;
    font-size: 1.8rem;
    font-weight: bold;
    line-height: 1;
    margin-bottom: 3px;
    text-shadow: 0 0 10px ${ELITE_COLOR}; // Elite color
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
    color: ${ELITE_COLOR}; // Elite color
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
const EliteLevelMapPage = () => { // Renamed component
    const { mode } = useParams(); 
    const navigate = useNavigate();

    const [mapData, setMapData] = useState(null); 
    const [loading, setLoading] = useState(true);
    const [selectedLevel, setSelectedLevel] = useState(null);
    // Force mode to 'elite' for this page, ignoring useParams if it's incorrect
    const currentMode = 'elite'; 

    useEffect(() => {
        const fetchMapData = () => {
            setLoading(true);
            
            const allLevels = MOCK_MAP_DATA.levels;
            // Filter for 'elite' levels
            const modeLevels = allLevels.filter(level => level.difficulty === 'elite');
            
            const filteredLevelData = MOCK_MAP_DATA.user_progress.level_data.filter(
                data => modeLevels.some(level => level.id === data.level_id)
            );
            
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
    const totalLevelsInMode = levels.length;

    return (
        <MapPageContainer>
            <BackButton to="/modes">
                <ChevronLeft size={30} />
            </BackButton>

            <MapHeader> {/* No $mode prop needed for fixed header style */}
                <ModeTitle>ELITE MODE</ModeTitle> {/* Hardcoded title */}
                <p style={{fontSize: '1rem', color: '#eee'}}>LEVEL UP. ADVANCED THREATS AND SOCIAL ENGINEERING. TEST YOUR SKILLS.</p> {/* Hardcoded description */}
                <p style={{fontSize: '1.2rem', color: 'white', marginTop: '20px'}}>SELECT YOUR LEVEL</p>
            </MapHeader>
            
            <MapContentWrapper>
                <MapPath 
                    levels={levels} 
                    userProgress={user_progress} 
                    mode={currentMode} 
                />

                {levels.map(level => {
                    // Check if current level is considered 'locked' relative to user's overall progress
                    // and if it's within the 'elite' difficulty range.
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
                            mode={currentMode} // Pass 'elite' mode to MapNode for styling
                        />
                    );
                })}
            </MapContentWrapper>

            {/* Play Button */}
            {selectedLevel && (
                <PlayButtonContainer>
                    <button onClick={handlePlayClick} style={{backgroundColor: ELITE_COLOR, padding: '15px 35px', border: 'none', color: 'black', fontFamily: 'inherit'}}>
                        START CHALLENGE: LEVEL {selectedLevel.id}
                    </button>
                </PlayButtonContainer>
            )}
            
            {/* Bottom Fixed Panel */}
            <BottomStatusBar>
                <StatItem>
                    <span>{totalCompleted}</span> <span>COMPLETED</span>
                </StatItem>
                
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

export default EliteLevelMapPage;