

import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Lock, Star } from 'lucide-react'; 

// --- KEYFRAME ANIMATIONS ---
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.08); }
  100% { transform: scale(1); }
`;

// --- STYLED COMPONENTS ---

const NodeContainer = styled(motion.create(NavLink))`
  position: absolute; 
  width: 80px;
  height: 80px;
  background-color: ${props => props.$isCurrent ? 'rgba(0, 0, 0, 0.7)' : 'rgba(0, 0, 0, 0.5)'};
  
  /* Use the mode color for borders and active state */
  border: 4px solid ${props => props.$isCurrent ? 'var(--color-rookie)' : (props.$isCompleted ? 'white' : '#888')};
  
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  
  color: ${props => props.$isCurrent ? 'var(--color-rookie)' : (props.$isCompleted ? 'white' : '#888')};
  font-size: 1.2rem;
  font-weight: bold;
  text-decoration: none;
  cursor: ${props => props.$isLocked ? 'not-allowed' : 'pointer'};
  z-index: 20;
  
  box-shadow: 0 0 15px ${props => props.$isCurrent ? 'var(--color-rookie)' : 'rgba(0,0,0,0.5)'};
  transition: all 0.2s ease-in-out;
  pointer-events: ${props => props.$isLocked ? 'none' : 'auto'};

  &:hover {
    transform: ${props => props.$isLocked ? 'none' : 'scale(1.1)'};
    box-shadow: ${props => props.$isLocked ? 'none' : '0 0 25px var(--color-rookie)'};
  }

  /* Current level indicator - FIX APPLIED HERE */
  ${props => props.$isCurrent && css`
    animation: ${pulse} 1.5s infinite ease-in-out;
    color: var(--color-rookie);
    text-shadow: 0 0 5px var(--color-rookie);
  `}
`;

const LevelText = styled.span`
  margin-top: 5px;
  font-size: 0.9rem;
`;

const StarRating = styled.div`
  position: absolute;
  top: -15px;
  display: flex;
  gap: 2px;
  color: gold; 
  filter: drop-shadow(0 0 3px rgba(0,0,0,0.5));
`;

// --- Main Component ---
const MapNode = ({ levelId, top, left, isLocked, isCompleted, starRating = 0, onSelect, isSelected, mode }) => {
    
    const renderStars = () => {
        return (
            <StarRating>
                {[...Array(starRating)].map((_, i) => <Star key={i} size={12} fill="gold" stroke="gold" />)}
            </StarRating>
        );
    };
    
    // Determine the current status for dynamic styling
    const isCurrent = isSelected && !isLocked;

    return (
        <NodeContainer
            to={isLocked ? '#' : `/play/${levelId}`} // Use '#' or a modal for locked levels
            onClick={isLocked ? null : onSelect}
            style={{ top: top, left: left }}
            $isCurrent={isCurrent}
            $isLocked={isLocked}
            $isCompleted={isCompleted}
            $mode={mode}
            
            // Framer Motion props for initial placement (Optional, but ensures smooth load)
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: levelId * 0.1 }}
        >
            {isCompleted && starRating > 0 && renderStars()}

            {isLocked ? (
                <Lock color="white" size={30} /> 
            ) : (
                levelId
            )}
            <LevelText>LEVEL {levelId}</LevelText>
        </NodeContainer>
    );
};

export default MapNode;