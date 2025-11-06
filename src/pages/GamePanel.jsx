

import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; 
import styled from 'styled-components';
import GameCard from '../components/GameCard';
import api from '../utils/api'; 

// --- Styled Component ---

const GameWrapper = styled.div`
  display: flex;
  min-height: calc(100vh - 60px); 
  overflow: hidden;
  position: relative;
`;

const SidePanel = styled.div`
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  background-color: ${props => props.$isHacker ? 'var(--bg-hacker-side)' : 'var(--bg-player-side)'};
`;

const CharacterImage = styled.img`
    position: absolute;
    bottom: 0;
    height: 80%; 
    max-height: 500px;
    transform: none; 
    filter: drop-shadow(0 0 10px rgba(0, 0, 0, 0.5));
    opacity: 0.8;
`;

const CardZone = styled.div`
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 50px;
    min-height: 200px;
    z-index: 10;
`;

const HealthBar = styled.div`
    background-color: var(--bg-primary);
    width: 20px;
    height: 200px;
    margin-top: 20px;
    border: 3px solid var(--purple-primary);
    border-radius: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column; 
    justify-content: flex-end; 
    position: absolute;
    top: 50px;
`;

const HealthFill = styled(motion.div)`
    width: 100%;
    height: ${props => props.$percent}%;
    background-color: ${props => props.$isHacker ? 'var(--color-error)' : 'var(--color-success)'};
    transition: height 0.5s ease-out;
    margin-top: auto; 
    display: flex;
    justify-content: center;
    font-weight: bold;
    color: var(--bg-primary); 
    padding-top: 5px;
`;

// --- Main Component ---

const GamePanel = () => {
    // Hooks
    const { levelId } = useParams();
    const navigate = useNavigate();

    // State
    const [hackerHealth, setHackerHealth] = useState(5);
    const [playerHealth, setPlayerHealth] = useState(5);
    const [currentRound, setCurrentRound] = useState(null); // Holds fetched Q/A data
    const [isLoading, setIsLoading] = useState(true);
    const [selectedCardId, setSelectedCardId] = useState(null);
    const [isAwaitingResult, setIsAwaitingResult] = useState(false);
    
    // Assets (Paths must be correct in /public/assets)
    const HACKER_IMAGE = '/assets/hacker_char.png';
    const PLAYER_IMAGE = '/assets/player_char.png';
    

    // 1. DYNAMIC DATA FETCHING EFFECT
    useEffect(() => {
        const fetchNextRound = async () => {
            setIsLoading(true);
            try {
                // 🚨 API Call to fetch the next scenario and defenses for this level
                const response = await api.get(`/game/level/${levelId}/challenge`); 
                
                setCurrentRound(response.data); 
            } catch (error) {
                console.error("Failed to fetch challenge:", error);
                // Redirect user back to the mode selection on severe error
                navigate('/modes'); 
            } finally {
                setIsLoading(false);
            }
        };

        // Fetch a new round only if the previous round concluded and health is okay
        if (!currentRound && playerHealth > 0 && hackerHealth > 0) {
            fetchNextRound();
        }
        
    }, [levelId, hackerHealth, playerHealth, currentRound, navigate]); 


    // 2. Handle Defense Card Selection (Submit Choice to Backend)
    const handleDefenseSelection = (cardId) => {
        if (isAwaitingResult || !currentRound) return;
        
        setSelectedCardId(cardId);
        setIsAwaitingResult(true);
        
        // 🚨 API Call to submit the player's choice and get the result (damage/XP)
        setTimeout(async () => {
            try {
                // This call is crucial for your friend's backend integration
                const result = await api.post(`/game/level/${levelId}/submit`, {
                    defenseId: cardId,
                    hackerHP: hackerHealth, 
                    playerHP: playerHealth
                });
                
                // Update client state based on server response
                setHackerHealth(result.data.newHackerHP);
                setPlayerHealth(result.data.newPlayerHP);
                
            } catch (error) {
                console.error("Failed to submit defense:", error);
            } finally {
                // Reset state to trigger next round fetch
                setSelectedCardId(null);
                setCurrentRound(null); 
                setIsAwaitingResult(false);
            }
        }, 1500); // Pause for visual feedback
    };
    
    
    // 3. Game Over Checks (With 3-second redirect)
    if (hackerHealth <= 0) {
        setTimeout(() => { navigate('/modes'); }, 3000); 
        
        return <GameWrapper style={{ justifyContent: 'center', alignItems: 'center' }}><h1 style={{ color: 'var(--color-success)' }}>MISSION SUCCESS! XP GAINED.</h1></GameWrapper>;
    }
    
    if (playerHealth <= 0) {
        setTimeout(() => { navigate('/modes'); }, 3000); 
        
        return <GameWrapper style={{ justifyContent: 'center', alignItems: 'center' }}><h1 style={{ color: 'var(--color-error)' }}>SYSTEM COMPROMISED! GAME OVER.</h1></GameWrapper>;
    }

    if (isLoading || !currentRound) {
        return <GameWrapper style={{ justifyContent: 'center', alignItems: 'center' }}><h1 style={{ color: 'var(--text-default)' }}>LOADING BATTLE SCENARIO...</h1></GameWrapper>;
    }


    // 4. Main Render (The Battle Interface)
    return (
        <GameWrapper>
            
            {/* HACKER SIDE (RED) */}
            <SidePanel $isHacker={true}>
                <h2 style={{ color: 'var(--text-default)', position: 'absolute', top: '20px', right: '20px' }}>HACKER</h2>
                
                <HealthBar style={{ left: 'auto', right: '20px' }}> 
                    <HealthFill $percent={(hackerHealth / 5) * 100} $isHacker={true}>
                         {hackerHealth}
                    </HealthFill>
                </HealthBar>
                
                <CharacterImage 
                    src={HACKER_IMAGE} 
                    alt="Hacker Character" 
                    style={{left: '50px', transform: 'scaleX(1)'}} 
                />
                
                {/* Attack Card Zone */}
                <CardZone>
                    <GameCard 
                        text={currentRound.hackerAttack.text}
                        isHacker={true} 
                        disabled={true} 
                        isSelected={true}
                    />
                </CardZone>
            </SidePanel>
            
            {/* PLAYER SIDE (BLUE) */}
            <SidePanel $isHacker={false}>
                <h2 style={{ color: 'var(--text-default)', position: 'absolute', top: '20px', left: '20px' }}>YOU</h2>

                <HealthBar style={{ left: '20px', right: 'auto' }}> 
                    <HealthFill $percent={(playerHealth / 5) * 100} $isHacker={false}>
                        {playerHealth}
                    </HealthFill>
                </HealthBar>

                <CharacterImage 
                    src={PLAYER_IMAGE} 
                    alt="Player Character" 
                    style={{right: '50px', transform: 'scaleX(-1)'}} 
                />
                
                {/* Defense Card Zone */}
                <CardZone>
                    {currentRound.playerDefenses.map(card => (
                        <GameCard 
                            key={card.id}
                            cardId={card.id}
                            text={currentRound.playerDefenses[card.id]?.text || card.text} /* Use actual text property if available */
                            isHacker={false} 
                            onClick={handleDefenseSelection}
                            disabled={isAwaitingResult}
                            isSelected={card.id === selectedCardId}
                        />
                    ))}
                </CardZone>
            </SidePanel>
        </GameWrapper>
    );
};

export default GamePanel;