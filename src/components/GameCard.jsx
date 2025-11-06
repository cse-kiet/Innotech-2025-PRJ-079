

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Skull, Shield } from 'lucide-react';

// --- Styled Components ---

const CardContainer = styled(motion.button)`
    /* Card color based on Hacker (Red) or Player (Blue) */
    background-color: ${props => props.$isHacker ? 'var(--color-hacker-card)' : 'var(--color-player-card)'};
    color: var(--text-default);
    border: 3px solid ${props => props.$isHacker ? 'var(--color-error)' : 'var(--purple-primary)'};
    border-radius: 0; /* Retro sharp corners */
    padding: 10px;
    width: 160px;
    height: 160px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    text-align: center;
    
    cursor: ${props => props.disabled ? 'default' : 'pointer'};
    transition: transform 0.2s, box-shadow 0.2s;
    font-size: 0.7rem; 
    line-height: 1.2;

    /* Highlight if selected */
    box-shadow: ${props => props.$isSelected ? `0 0 15px 5px var(--purple-accent)` : 'none'};

    &:not(:disabled):hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 15px var(--purple-primary);
    }
    
    &:disabled {
        opacity: 0.7;
    }
`;

const CardText = styled.p`
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 5px 0;
`;

const IconWrapper = styled.div`
    color: var(--bg-primary); /* Dark color for contrast on card */
    margin-top: 5px;
`;

// --- Main Component ---

const GameCard = ({ text, isHacker, onClick, disabled, isSelected, cardId }) => {
    return (
        <CardContainer
            $isHacker={isHacker}
            onClick={() => onClick && onClick(cardId)}
            disabled={disabled}
            $isSelected={isSelected}
            
            initial={{ opacity: 0, y: isHacker ? -100 : 100 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: disabled ? 1 : 1.05 }}
        >
            <IconWrapper $isHacker={isHacker}>
                {isHacker ? <Skull size={24} /> : <Shield size={24} />}
            </IconWrapper>
            <CardText>{text}</CardText>
        </CardContainer>
    );
};

export default GameCard;