// src/pages/LeaderboardPage.jsx (Alignment Fixes)

import React from 'react';
import styled from 'styled-components';
import { Trophy, Medal } from 'lucide-react'; 

// --- Mock Data (Based on Figma Design) ---
const MOCK_RANKING = [
    { rank: 1, player: 'CYBERNINJA', score: 1850, level: 'HARD', badges: 12 },
    { rank: 2, player: 'PHISHTERMINATOR', score: 1720, level: 'HARD', badges: 11 },
    { rank: 3, player: 'THREATHUNTER99', score: 1650, level: 'HARD', badges: 10 },
    { rank: 4, player: 'SECUREBOT', score: 1580, level: 'MEDIUM', badges: 9 },
    { rank: 5, player: 'DEFENDERX', score: 1520, level: 'MEDIUM', badges: 9 },
    { rank: 6, player: 'HACKSLAYER', score: 1380, level: 'MEDIUM', badges: 8 },
    { rank: 7, player: 'CYBERGUARD', score: 1250, level: 'BEGINNER', badges: 7 },
    { rank: 8, player: 'NETDEFENDER', score: 1120, level: 'BEGINNER', badges: 6 },
    { rank: 9, player: 'SCANMASTER', score: 980, level: 'BEGINNER', badges: 5 },
    { rank: 10, player: 'CYBERWARRIOR', score: 0, level: 'BEGINNER', badges: 0 },
];

// --- Styled Components (Matching Figma Aesthetic) ---

const LeaderboardWrapper = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 30px;
  background-color: var(--bg-primary); 
`;

const PageHeader = styled.div`
    text-align: center;
    margin-bottom: 40px;
`;

const RankIcon = styled.div`
    color: gold;
    filter: drop-shadow(0 0 10px gold);
    margin-bottom: 10px;
    font-size: 4rem;
`;

const PageTitle = styled.h1`
    color: var(--purple-accent);
    font-size: 2.5rem;
    text-shadow: 0 0 8px var(--purple-accent);
`;

const RankListContainer = styled.div`
    background-color: var(--bg-secondary);
    border: 3px solid var(--purple-primary);
    border-radius: 15px; 
    overflow: hidden;
    box-shadow: 0 0 20px rgba(155, 89, 182, 0.5);
`;

const RankItem = styled.div`
    display: grid;
    /* FIX 1: Slightly adjust column size for better visual balance */
    grid-template-columns: 80px 1.5fr 1fr 120px 100px; 
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid var(--bg-primary);
    font-size: 0.8rem;
    color: var(--text-default);
    
    /* Highlight Top 3 with distinct background */
    background-color: ${props => props.$rank <= 3 ? 'rgba(155, 89, 182, 0.1)' : 'transparent'};
    
    /* FIX 2: Apply alignment to score/level/badges columns */
    & > span:nth-child(3), /* SCORE */
    & > span:nth-child(4), /* LEVEL BADGE CONTAINER */
    & > span:nth-child(5) { /* BADGES COUNT */
        text-align: center; 
        justify-content: center;
    }
`;

const RankHeader = styled(RankItem)`
    background-color: var(--bg-primary);
    border-bottom: 3px solid var(--purple-accent);
    color: var(--purple-accent);
    font-weight: bold;
    
    /* Ensure Header columns align */
    & > span:nth-child(3), 
    & > span:nth-child(4), 
    & > span:nth-child(5) {
        text-align: center;
    }
`;

const PlayerInfo = styled.div`
    display: flex;
    align-items: center;
    gap: 15px;

    .avatar {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background-color: var(--purple-primary);
        border: 2px solid white;
    }
`;

const LevelBadge = styled.span`
    background-color: ${props => {
        if (props.$level === 'HARD') return 'var(--color-legendary)';
        if (props.$level === 'MEDIUM') return 'var(--color-elite)';
        if (props.$level === 'BEGINNER') return 'var(--color-rookie)';
        return '#555';
    }};
    padding: 5px 10px;
    border-radius: 5px;
    font-size: 0.7rem;
    color: var(--bg-primary); 
    font-weight: bold;
    
    /* FIX 3: Center text inside the badge */
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 80px; /* Set a fixed width for the badge itself for cleaner centering */
    margin: 0 auto; /* Center the badge within its grid column */
`;

const GetRankIcon = (rank) => {
    if (rank === 1) return <Trophy size={20} color="gold" fill="gold" />;
    if (rank === 2) return <Medal size={20} color="silver" fill="silver" />;
    if (rank === 3) return <Medal size={20} color="#CD7F32" fill="#CD7F32" />; // Bronze
    return `#${rank}`;
};


// --- Main Component ---

const LeaderboardPage = () => {
    return (
        <LeaderboardWrapper>
            <PageHeader>
                <RankIcon><Trophy size={50} /></RankIcon>
                <PageTitle>GLOBAL LEADERBOARD</PageTitle>
            </PageHeader>

            <RankListContainer>
                <RankHeader as="div">
                    <span>RANK</span>
                    <span>PLAYER</span>
                    <span>SCORE</span>
                    <span>LEVEL</span>
                    <span>BADGES</span>
                </RankHeader>

                {MOCK_RANKING.map((agent) => (
                    <RankItem key={agent.rank} $rank={agent.rank}>
                        <span>{GetRankIcon(agent.rank)}</span>
                        <PlayerInfo>
                            <div className="avatar"></div>
                            {agent.player}
                        </PlayerInfo>
                        <span>{agent.score}</span>
                        <LevelBadge $level={agent.level}>{agent.level}</LevelBadge>
                        <span>{agent.badges}</span>
                    </RankItem>
                ))}
            </RankListContainer>
        </LeaderboardWrapper>
    );
};

export default LeaderboardPage;