

import React from 'react';
import styled from 'styled-components';
import { Award, Zap, Lock, Star, Shield, Cpu, Target } from 'lucide-react'; 

// --- Mock Data (Based on common gamification achievements) ---
const MOCK_ACHIEVEMENTS = [
    { id: 1, name: 'Rookie Defender', type: 'Mode', description: 'Complete Rookie Mode.', icon: Shield, unlocked: true, color: 'var(--color-rookie)' },
    { id: 2, name: 'Elite Guardian', type: 'Mode', description: 'Complete Elite Mode.', icon: Zap, unlocked: false, color: 'var(--color-elite)' },
    { id: 3, name: 'Legendary Master', type: 'Mode', description: 'Complete Legendary Mode.', icon: Target, unlocked: false, color: 'var(--color-legendary)' },
    { id: 4, name: 'Perfect Start', type: 'Star', description: 'Achieve 3 stars on Level 1.', icon: Star, unlocked: true, color: 'gold' },
    { id: 5, name: 'The Streak', type: 'Combat', description: 'Win 5 battles in a row.', icon: Zap, unlocked: true, color: 'var(--purple-primary)' },
    { id: 6, name: 'Phishing Expert', type: 'Topic', description: 'Clear all Phishing levels.', icon: Cpu, unlocked: false, color: 'var(--color-elite)' },
    { id: 7, name: 'The Vault', type: 'Topic', description: 'Clear all Password levels.', icon: Lock, unlocked: false, color: '#FF7F50' },
    { id: 8, name: 'Full Arsenal', type: 'Collection', description: 'Collect 50 total stars.', icon: Star, unlocked: true, color: 'var(--color-rookie)' },
    { id: 9, name: 'Bug Hunter', type: 'Combat', description: 'Use the correct counter card 100 times.', icon: Target, unlocked: false, color: '#A9A9A9' },
    { id: 10, name: 'Code Breaker', type: 'Topic', description: 'Clear all Injection levels.', icon: Cpu, unlocked: false, color: 'var(--color-legendary)' },
];

// --- Styled Components  ---

const AchievementsWrapper = styled.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 30px;
  color: var(--text-default);
`;

const PageHeader = styled.div`
    text-align: center;
    margin-bottom: 50px;
`;

const HeaderIcon = styled.div`
    color: var(--purple-accent);
    filter: drop-shadow(0 0 10px var(--purple-accent));
    margin-bottom: 10px;
    font-size: 4rem;
`;

const PageTitle = styled.h1`
    color: var(--purple-accent);
    font-size: 2.5rem;
    text-shadow: 0 0 8px var(--purple-accent);
`;

const AchievementGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 25px;
    padding: 20px;
    background-color: var(--bg-secondary);
    border: 3px solid var(--purple-primary);
    border-radius: 15px;
    box-shadow: 0 0 20px rgba(155, 89, 182, 0.5);
`;

const AchievementCard = styled.div`
    background-color: ${props => props.$unlocked ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.3)'};
    border: 1px solid ${props => props.$unlocked ? props.$color : '#444'};
    padding: 20px;
    border-radius: var(--radius-md);
    text-align: center;
    transition: transform 0.3s, box-shadow 0.3s;
    
    /* Apply glow for unlocked achievements */
    box-shadow: ${props => props.$unlocked ? `0 0 15px ${props.$color}` : 'none'};

    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 0 25px ${props => props.$unlocked ? props.$color : '#555'};
    }
`;

const BadgeIconContainer = styled.div`
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background-color: ${props => props.$unlocked ? props.$color : '#333'};
    margin: 0 auto 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    
    /* Visual difference for locked items */
    filter: ${props => props.$unlocked ? 'none' : 'grayscale(100%) opacity(0.5)'};

    svg {
        color: var(--bg-primary); 
        font-size: 40px;
        stroke-width: 1.5;
    }
`;

const AchievementName = styled.h3`
    font-size: 1rem;
    color: ${props => props.$unlocked ? 'var(--text-default)' : '#999'};
    margin-bottom: 5px;
`;

const AchievementDescription = styled.p`
    font-size: 0.7rem;
    color: ${props => props.$unlocked ? '#ccc' : '#666'};
    min-height: 30px; /* To prevent layout shift */
`;

const LockOverlay = styled.div`
    color: #ff0000;
    margin-top: -10px;
    font-size: 0.8rem;
    text-shadow: 0 0 5px #ff0000;
`;


// --- Main Component ---

const AchievementsPage = () => {
    const totalAchievements = MOCK_ACHIEVEMENTS.length;
    const unlockedCount = MOCK_ACHIEVEMENTS.filter(a => a.unlocked).length;

    return (
        <AchievementsWrapper>
            <PageHeader>
                <HeaderIcon><Award size={50} /></HeaderIcon>
                <PageTitle>YOUR CYBER MILESTONES</PageTitle>
                <p style={{fontSize: '1rem', color: '#ccc', marginTop: '15px'}}>
                    {unlockedCount} / {totalAchievements} ACHIEVEMENTS UNLOCKED
                </p>
            </PageHeader>

            <AchievementGrid>
                {MOCK_ACHIEVEMENTS.map((ach) => {
                    const Icon = ach.icon; 

                    return (
                        <AchievementCard key={ach.id} $unlocked={ach.unlocked} $color={ach.color}>
                            <BadgeIconContainer $unlocked={ach.unlocked} $color={ach.color}>
                                {ach.unlocked ? <Icon size={40} /> : <Lock size={40} />}
                            </BadgeIconContainer>

                            <AchievementName $unlocked={ach.unlocked}>
                                {ach.name}
                            </AchievementName>
                            
                            <AchievementDescription $unlocked={ach.unlocked}>
                                {ach.description}
                            </AchievementDescription>

                            {!ach.unlocked && (
                                <LockOverlay>LOCKED</LockOverlay>
                            )}
                        </AchievementCard>
                    );
                })}
            </AchievementGrid>
        </AchievementsWrapper>
    );
};

export default AchievementsPage;