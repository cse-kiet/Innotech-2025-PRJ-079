

import React from 'react';
import styled from 'styled-components';
import { Play, Trophy, LogOut } from 'lucide-react'; 
import { motion } from 'framer-motion'; 

// --- MOCK DATA (Using hardcoded data for static testing) ---
const mockUser = { 
    username: 'HARDIK PANDYA', total_score: 1200, badges: 3, 
    streak: '5 DAYS', level: 'BEGINNER', accuracy: '85%', 
    time_played: '2H 15M', best_streak: '8 CORRECT', rank: '#42',
    stages_completed: 8, total_stages: 18
};

// --- Utility Function (Mimics Backend Logic) ---
const calculateLevelProgress = (stagesCompleted, totalStages) => {
    const progressPercent = (stagesCompleted / totalStages) * 100;
    return progressPercent;
};
const progressPercent = calculateLevelProgress(mockUser.stages_completed, mockUser.total_stages);

// --- Styled Components (Matching Figma Aesthetic) ---

const ProfileWrapper = styled.div`
  max-width: 1100px;
  margin: 40px auto;
  padding: 30px;
  background-color: var(--bg-primary);
  color: var(--text-default);
`;

const ProfileHeader = styled.div`
    background-color: var(--bg-secondary);
    border: 2px solid var(--purple-primary);
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
    border-radius: var(--radius-md);
`;

const UserInfo = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
`;

const UserAvatar = styled.div`
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background-color: var(--purple-primary);
    border: 3px solid var(--purple-accent);
`;

const UserName = styled.h2`
    font-size: 1.5rem;
    color: var(--purple-accent);
    margin-bottom: 5px;
`;

// FIX: UserLevel must be defined as a styled component to be used below
const UserLevel = styled.p`
    font-size: 0.9rem;
    color: #ccc;
`;


const ResumeButton = styled.button`
    background-color: var(--text-default);
    color: var(--bg-primary);
    border: 3px solid var(--color-success);
    padding: 10px 20px;
    font-family: inherit;
    font-size: 0.9rem;
    cursor: pointer;
    box-shadow: 0 0 10px var(--color-success);
    transition: filter 0.3s;

    &:hover { filter: brightness(1.2); }
`;

const StatCardsGrid = styled.div`
    display: flex;
    justify-content: flex-start;
    gap: 20px;
    margin-bottom: 40px;
`;

const StatCard = styled.div`
    background-color: var(--bg-secondary);
    border: 1px solid var(--purple-primary);
    padding: 10px 15px;
    text-align: center;
    font-size: 0.8rem;
    min-width: 120px;
    border-radius: var(--radius-md);

    span {
        display: block;
        font-size: 1.2rem;
        color: var(--color-success);
        text-shadow: 0 0 5px var(--color-success);
        margin-bottom: 5px;
    }
`;

const SectionContainer = styled.div`
    background-color: var(--bg-secondary);
    border: 2px solid var(--purple-primary);
    border-radius: var(--radius-md);
    padding: 25px;
    margin-bottom: 25px;
    text-align: left;
`;

const SectionTitle = styled.h3`
    font-size: 1.3rem;
    color: var(--purple-accent);
    margin-bottom: 15px;
    border-bottom: 1px solid var(--purple-accent);
    padding-bottom: 5px;
`;

const ProgressBar = styled.div`
    height: 10px;
    width: 100%;
    background-color: var(--bg-primary);
    border: 1px solid var(--purple-primary);
    margin-top: 10px;
    border-radius: 5px;
`;

const ProgressBarFill = styled.div`
    height: 100%;
    width: ${props => props.$percent}%;
    background-color: var(--color-success);
    transition: width 0.5s ease;
    border-radius: 5px;
`;

const QuickStatsItem = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    font-size: 0.8rem;
    padding: 5px 0;
    
    span { color: var(--color-success); }
`;

const ActivityItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px dashed var(--bg-primary);
    font-size: 0.8rem;

    span {
        color: var(--color-success);
        text-shadow: 0 0 3px var(--color-success);
    }
`;

// FIX: Ensure Logout Button uses motion correctly to prevent warnings
const MotionLogoutButton = styled(motion.button)`
    margin-top: 30px;
    padding: 10px 20px;
    background-color: var(--bg-hacker-side); 
    color: var(--text-default);
    border: 2px solid var(--color-error);
    font-family: inherit;
    cursor: pointer;
    font-size: 0.9rem;
    box-shadow: 0 0 8px var(--color-error);
    transition: background-color 0.3s;

    &:hover {
        background-color: var(--color-error);
    }
`;


// --- Main Component ---

const ProfilePage = () => {
    
    const handleLogout = () => {
        alert("LOGOUT INITIATED (Integration required).");
    };

    return (
        <ProfileWrapper>
            {/* Header Section */}
            <ProfileHeader>
                <UserInfo>
                    <UserAvatar />
                    <div>
                        <UserName>{mockUser.username}</UserName>
                        <UserLevel>LEVEL: {mockUser.level}</UserLevel> {/* <-- UserLevel is now defined */}
                    </div>
                </UserInfo>
                <ResumeButton>
                    <Play size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> 
                    RESUME NOW
                </ResumeButton>
            </ProfileHeader>

            {/* Quick Stat Cards */}
            <StatCardsGrid>
                <StatCard><span>{mockUser.total_score}</span> TOTAL SCORE</StatCard>
                <StatCard><span>{mockUser.badges}</span> BADGES</StatCard>
                <StatCard><span>{mockUser.streak}</span> STREAK</StatCard>
            </StatCardsGrid>

            {/* Progress and Quick Stats Overview */}
            <div style={{ display: 'flex', gap: '25px', marginBottom: '25px' }}>
                
                {/* Progress Overview (Left) */}
                <SectionContainer style={{ flex: 3 }}>
                    <SectionTitle>PROGRESS OVERVIEW</SectionTitle>
                    <p style={{marginBottom: '10px'}}>{mockUser.stages_completed}/{mockUser.total_stages} STAGES COMPLETED</p>
                    
                    <ProgressBar><ProgressBarFill $percent={progressPercent} /></ProgressBar>

                    {/* Level Boxes */}
                    <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                        <StatCard style={{borderColor: 'var(--color-rookie)'}}>BEGINNER 8/8 COMPLETE</StatCard>
                        <StatCard style={{borderColor: 'var(--purple-primary)'}}>MEDIUM 0/8 LOCKED</StatCard>
                        <StatCard style={{borderColor: 'var(--purple-primary)'}}>HARD 0/8 LOCKED</StatCard>
                    </div>
                </SectionContainer>

                {/* Quick Stats (Right) */}
                <SectionContainer style={{ flex: 2 }}>
                    <SectionTitle>QUICK STATS</SectionTitle>
                    <QuickStatsItem>ACCURACY RATE: <span>{mockUser.accuracy}</span></QuickStatsItem>
                    <QuickStatsItem>TOTAL TIME PLAYED: <span>{mockUser.time_played}</span></QuickStatsItem>
                    <QuickStatsItem>BEST STREAK: <span>{mockUser.best_streak}</span></QuickStatsItem>
                    <QuickStatsItem>RANK: <span>{mockUser.rank}</span></QuickStatsItem>
                </SectionContainer>
            </div>

            {/* Recent Activity */}
            <SectionContainer>
                <SectionTitle>RECENT ACTIVITY</SectionTitle>
                {[...Array(5)].map((_, index) => (
                    <ActivityItem key={index}>
                        <p><Trophy size={16} style={{verticalAlign: 'middle', marginRight: '5px'}}/> COMPLETED STAGE 6 - BEGINNER</p>
                        <span>100XP</span>
                    </ActivityItem>
                ))}
            </SectionContainer>
            
            {/* Logout Button */}
            <MotionLogoutButton onClick={handleLogout} whileTap={{ scale: 0.95 }}>
                <LogOut size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }}/> LOGOUT AGENT
            </MotionLogoutButton>

        </ProfileWrapper>
    );
};

export default ProfilePage;