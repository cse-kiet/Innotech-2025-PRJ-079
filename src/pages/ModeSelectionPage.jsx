

import React from 'react';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Zap, Flame } from 'lucide-react'; 

// --- STYLED COMPONENTS (Matching Figma Aesthetic) ---
const ModeSelectionContainer = styled.div`
  min-height: calc(100vh - 60px); 
  background: url('/assets/cyber-city-bg.jpg') no-repeat center center fixed; /* Placeholder background */
  background-size: cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  color: var(--text-default);
  font-family: var(--font-pixel);
`;

const ModeHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
  text-shadow: 0 0 15px rgba(0, 255, 255, 0.8); 
`;

const MainTitle = styled.h1`
  font-size: 3.5rem;
  color: white;
  margin-bottom: 15px;
  letter-spacing: 5px;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #ccc;
  max-width: 600px;
  line-height: 1.5;
`;

const ModeCardsContainer = styled.div`
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
  justify-content: center;
`;

const ModeCard = styled(motion.div)`
  background-color: rgba(0, 0, 0, 0.5); 
  border: 3px solid ${props => props.$borderColor};
  border-radius: 10px;
  padding: 30px;
  width: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 0 20px ${props => props.$borderColor}, inset 0 0 10px ${props => props.$borderColor};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px) scale(1.02);
  }
`;

const ModeIcon = styled.div`
  color: ${props => props.$iconColor};
  font-size: 3rem;
  margin-bottom: 20px;
  filter: drop-shadow(0 0 10px ${props => props.$iconColor});
`;

const ModeTitle = styled.h2`
  font-size: 2rem;
  color: ${props => props.$titleColor};
  margin-bottom: 15px;
`;

const ModeDescription = styled.p`
  font-size: 0.9rem;
  color: #eee;
  margin-bottom: 25px;
  min-height: 70px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  width: 100%;
  margin-bottom: 30px;
`;

const StatItem = styled.div`
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid ${props => props.$borderColor};
  padding: 10px 15px;
  border-radius: 5px;
  color: #fff;
  font-size: 0.8rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const EnterButton = styled(NavLink)`
  background-color: ${props => props.$buttonColor};
  color: black;
  border: none;
  padding: 15px 30px;
  font-size: 1rem;
  font-family: inherit;
  cursor: pointer;
  border-radius: 5px;
  text-decoration: none;
  text-align: center;
  box-shadow: 0 0 15px ${props => props.$buttonColor};
  transition: filter 0.3s;

  &:hover {
    filter: brightness(1.2);
  }
`;


const ModeSelectionPage = () => {
  return (
    <ModeSelectionContainer>
      <ModeHeader>
        <MainTitle>SELECT MODE</MainTitle>
        <Subtitle>CHOOSE YOUR DIFFICULTY LEVEL AND BEGIN YOUR CYBER AWARENESS MISSION</Subtitle>
      </ModeHeader>

      <ModeCardsContainer>
        {/* Rookie Mode - GREEN */}
        <ModeCard $borderColor="var(--color-rookie)" whileHover={{ y: -10, scale: 1.02 }}>
          <ModeIcon $iconColor="var(--color-rookie)"><Shield size={60} /></ModeIcon>
          <ModeTitle $titleColor="var(--color-rookie)">ROOKIE MODE</ModeTitle>
          <ModeDescription>
            START YOUR JOURNEY. BASIC PHISHING SCENARIOS. PERFECT FOR CYBER NEWBIES.
          </ModeDescription>
          <StatsGrid>
            <StatItem $borderColor="var(--color-rookie)">LEVELS <span>8</span></StatItem>
            <StatItem $borderColor="var(--color-rookie)">XP <span>1X</span></StatItem>
          </StatsGrid>
          <EnterButton $buttonColor="var(--color-rookie)" to="/map/rookie">
            ENTER {'>'}
          </EnterButton>
        </ModeCard>

        {/* Elite Mode - BLUE */}
        <ModeCard $borderColor="var(--color-elite)" whileHover={{ y: -10, scale: 1.02 }}>
          <ModeIcon $iconColor="var(--color-elite)"><Zap size={60} /></ModeIcon>
          <ModeTitle $titleColor="var(--color-elite)">ELITE MODE</ModeTitle>
          <ModeDescription>
            LEVEL UP. ADVANCED THREATS AND SOCIAL ENGINEERING. TEST YOUR SKILLS.
          </ModeDescription>
          <StatsGrid>
            <StatItem $borderColor="var(--color-elite)">LEVELS <span>8</span></StatItem>
            <StatItem $borderColor="var(--color-elite)">XP <span>1.5X</span></StatItem>
          </StatsGrid>
          <EnterButton $buttonColor="var(--color-elite)" to="/map/elite">
            ENTER {'>'}
          </EnterButton>
        </ModeCard>

        {/* Legendary Mode - RED */}
        <ModeCard $borderColor="var(--color-legendary)" whileHover={{ y: -10, scale: 1.02 }}>
          <ModeIcon $iconColor="var(--color-legendary)"><Flame size={60} /></ModeIcon>
          <ModeTitle $titleColor="var(--color-legendary)">LEGENDARY MODE</ModeTitle>
          <ModeDescription>
            ULTIMATE CHALLENGE. SOPHISTICATED ATTACKS. ONLY FOR CYBER WARRIORS.
          </ModeDescription>
          <StatsGrid>
            <StatItem $borderColor="var(--color-legendary)">LEVELS <span>8</span></StatItem>
            <StatItem $borderColor="var(--color-legendary)">XP <span>2X</span></StatItem>
          </StatsGrid>
          <EnterButton $buttonColor="var(--color-legendary)" to="/map/legendary">
            ENTER {'>'}
          </EnterButton>
        </ModeCard>
      </ModeCardsContainer>
    </ModeSelectionContainer>
  );
};

export default ModeSelectionPage;