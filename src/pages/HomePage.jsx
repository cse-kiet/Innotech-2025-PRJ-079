

import React from 'react';
import styled, { keyframes } from 'styled-components';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Shield, Trophy } from 'lucide-react'; 

// IMPORTANT: You MUST have 'homepage-hero-full-background.png' in your 'src/assets/' folder.
import FullHeroBackgroundSource from '../assets/homepage-hero-full-background.png'; 
import MidSectionImageSource from '../assets/homepage_mid_section_img.png';


// --- KEYFRAME ANIMATIONS (Kept for button hover effects) ---
const pulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.02); opacity: 0.9; }
  100% { transform: scale(1); opacity: 1; }
`;

// --- STYLED COMPONENTS ---

const HomePageContainer = styled.div`
  min-height: 100vh;
  background-color: var(--bg-primary); 
  color: var(--text-default);
  font-family: var(--font-pixel);
  overflow-x: hidden;
  position: relative;
`;

// src/pages/HomePage.jsx (MODIFIED TopSection)

const TopSection = styled.div`
  background-image: url(${FullHeroBackgroundSource}); 
  
  /* Use cover to ensure the container is filled */
  background-size: cover; 
  background-position: center top; 
  background-repeat: no-repeat;
  
  /* FIX: Explicitly set a stable height, adjusting the image positioning */
  height: 600px; /* Set a specific height */ 
  
  /* CRITICAL: Ensure image scales down but covers area */
  background-size: 100% 100%; /* FIX: Force image to stretch and fit the 600px height */

  padding-top: 60px; 
  position: relative;
  border-bottom: 5px solid var(--purple-primary);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow: hidden;
`;

const ButtonGroup = styled.div`
  position:fixed;
  
  /* CRITICAL: These values align the buttons to your background image as per the screenshot. */
  /* You may need to fine-tune 'top' and 'right' slightly for perfect alignment across different screens. */
  top: 66vh; /* Moved slightly down to align with the image's "PLAY NOW" */
  right: 74vh; /* Aligns horizontally with the box in the image */
  transform: translateX(50%);
  display: flex;
  flex-direction: column; 
  gap: 5px; /* Reduced gap between PLAY NOW and LOGIN */
  z-index: 50; 
  position:absolute;
`;

const PlayNowButton = styled(motion.create(NavLink))`
  background-color: var(--purple-primary);
  color: var(--bg-primary); 
  border: none;
  padding: 15px 30px;
  font-size: 1rem;
  font-family: inherit;
  cursor: pointer;
  border-radius: 5px;
  box-shadow: 0 0 15px var(--purple-primary);
  transition: all 0.3s ease;
  text-decoration: none;
  text-align: center;
  width: 200px; /* Consistent width for the main button */

  &:hover {
    background-color: var(--purple-accent);
    box-shadow: 0 0 20px var(--purple-accent);
  }
`;

const LoginLink = styled(motion.create(NavLink))`
  color: var(--text-default); /* Lighter color for a text link */
  font-size: 0.9rem; /* Smaller font size */
  font-family: inherit;
  text-decoration: none; /* No underline by default */
  text-align: center;
  width: 200px; /* Match width of the button for centering */
  padding: 5px 0; /* Some vertical padding */

  &:hover {
    color: var(--purple-accent); /* Highlight on hover */
    text-decoration: underline; /* Underline on hover */
    cursor: pointer;
  }
`;

const MidSection = styled.div`
  background-color: #0c0623; 
  padding: 80px 50px;
  text-align: center;
  display: flex;
  flex-direction: row; 
  align-items: center;
  justify-content: center;
  gap: 50px;
  border-bottom: 5px solid var(--purple-primary);
`;

const MidSectionImage = styled.img`
  width: 40%; 
  max-width: 400px;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 0 20px var(--color-elite));
`;

const MidSectionText = styled.h1`
  font-size: 4rem;
  color: white;
  text-shadow: 0 0 15px rgba(255, 255, 255, 0.8);
  letter-spacing: 5px;
  line-height: 1.2;
`;

const BottomSection = styled.div`
  padding: 80px 50px;
  background-color: #0c0623;
  text-align: center;
`;

const SectionHeader = styled.h2`
  font-size: 2.5rem;
  color: var(--purple-accent);
  margin-bottom: 50px;
  text-shadow: 0 0 10px var(--purple-accent);
`;

const AboutText = styled.p`
  max-width: 800px;
  margin: 0 auto 50px auto;
  font-size: 1rem;
  color: #ccc;
  line-height: 1.6;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  max-width: 1000px;
  margin: 0 auto 80px auto;
`;

const FeatureItem = styled.div`
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--purple-primary);
  padding: 20px;
  border-radius: 8px;
  text-align: left;
  box-shadow: 0 0 10px rgba(155, 89, 182, 0.3);
  min-height: 120px;
`;

const FeatureTitle = styled.h3`
  color: var(--purple-accent);
  font-size: 1.1rem;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const FeatureDescription = styled.p`
  color: #aaa;
  font-size: 0.9rem;
`;

const RulesList = styled.ol`
  list-style: none;
  padding: 0;
  max-width: 800px;
  margin: 0 auto;
  text-align: left;
`;

const RuleItem = styled.li`
  background-color: rgba(255, 255, 255, 0.02);
  border-left: 3px solid var(--purple-primary);
  padding: 15px;
  margin-bottom: 15px;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #eee;
  box-shadow: 0 0 5px rgba(155, 89, 182, 0.2);
`;

// --- Main Component ---
const HomePage = () => {
  return (
    <HomePageContainer>
      {/* TOP SECTION: Hero Banner with buttons overlaid */}
      <TopSection>
        <ButtonGroup>
          <PlayNowButton to="/modes" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            PLAY NOW
          </PlayNowButton>
          <LoginLink to="/login" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            LOGIN
          </LoginLink>
        </ButtonGroup>
      </TopSection>

      {/* MID SECTION: "LET THE GAME BEGIN'S" with Image */}
      <MidSection>
        <MidSectionImage src={MidSectionImageSource} alt="Gaming Setup" /> 
        <MidSectionText>LET THE <br/>GAME <br/>BEGIN'S</MidSectionText>
      </MidSection>

      {/* BOTTOM SECTION: About the Game, Features, and Rules */}
      <BottomSection>
        <SectionHeader>ABOUT THE GAME</SectionHeader>
        <AboutText>
          DEFEND HACKER- DO YOU WANT TO KNOW YOUR LEVEL OF KNOWLEDGE ABOUT COMMON PHISHING SCAMS OR THE DEFENSE TACTICS TO ELIMINATE THE PHISHING? READ ABOUT THE GAME RULES AND STAY UP TO CURRENT ONGOING THREATS OR THE DEFENSE THAT CAN BE USED AS A INDIVIDUAL. PLAY AND SAVE YOUR SELF FROM GETTING YOUR INFORMATION HACKED WITH DEFEND HACKER!
        </AboutText>

        {/* Feature Grid */}
        <FeatureGrid>
          <FeatureItem>
            <FeatureTitle><Shield size={20} /> 24 LEVELS</FeatureTitle>
            <FeatureDescription>Immerse yourself in 24 unique cyber scenarios.</FeatureDescription>
          </FeatureItem>
          <FeatureItem>
            <FeatureTitle><Trophy size={20} /> EARN STARS</FeatureTitle>
            <FeatureDescription>Collect stars based on your performance.</FeatureDescription>
          </FeatureItem>
          <FeatureItem>
            <FeatureTitle><Zap size={20} /> LEVEL UP</FeatureTitle>
            <FeatureDescription>Advance through tiers and unlock new challenges.</FeatureDescription>
          </FeatureItem>
        </FeatureGrid>

        {/* Game Rules */}
        <SectionHeader>RULES</SectionHeader>
        <RulesList>
          <RuleItem>1. CHOOSE YOUR LEVEL — START WITH BEGINNER, THEN UNLOCK MEDIUM AND HARD AS YOU PROGRESS.</RuleItem>
          <RuleItem>2. READ THE SCENARIO CAREFULLY — EACH STAGE SHOWS A REAL-LIFE CYBER SITUATION.</RuleItem>
          <RuleItem>3. SELECT YOUR MOVE — SELECT WHETHER IT'S SAFE OR PHISHING/THREAT.</RuleItem>
          <RuleItem>4. LEARN CONSTANTLY — GET FEEDBACK AFTER EVERY ANSWER TO IMPROVE YOUR AWARENESS.</RuleItem>
          <RuleItem>5. EARN POINTS & STREAKS — CORRECT ANSWERS AND STREAKS BOOST YOUR SCORE.</RuleItem>
          <RuleItem>6. UNLOCK ALL STAGES — FINISH 6 STAGES PER LEVEL TO MOVE AHEAD.</RuleItem>
          <RuleItem>7. CHECK THE LEADERBOARD — COMPETE WITH OTHERS AND SHOW YOUR CYBER-SKILLS.</RuleItem>
          <RuleItem>8. PLAY FAIR & PLAY SAFE — NO CHEATING OR REFRESHING; IT'S ALL ABOUT LEARNING SMART.</RuleItem>
        </RulesList>
      </BottomSection>
    </HomePageContainer>
  );
};

export default HomePage;