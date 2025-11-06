

import React from 'react';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { Home, Map, User, Award, List } from 'lucide-react'; 

// --- Styled Components ---
const NavContainer = styled.nav`
    background-color: var(--bg-secondary); 
    border-bottom: 3px solid var(--purple-primary); 
    padding: 10px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 1000; 
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.5); 
`;

const Logo = styled(NavLink)`
    color: var(--purple-accent);
    font-size: 1.5rem;
    font-weight: bold;
    text-decoration: none;
    text-shadow: 0 0 5px var(--purple-accent);
`;

const NavLinks = styled.div`
    display: flex;
    align-items: center;
    gap: 35px; 
`;

const StyledLink = styled(NavLink)`
    display: flex;
    align-items: center;
    gap: 5px;
    color: var(--text-default);
    text-decoration: none;
    padding: 5px 0px; 
    transition: all 0.2s ease;
    font-size: 0.8rem;
    border-bottom: 2px solid transparent;

    &:hover {
        color: var(--purple-accent);
        text-shadow: 0 0 10px var(--purple-accent); 
    }
    
    &.active {
        color: var(--purple-primary);
        border-bottom: 2px solid var(--purple-primary);
        text-shadow: 0 0 12px var(--purple-primary); 
    }
`;

// --- Main Component ---

const NavigationBar = () => {
    return (
        <NavContainer>
            <Logo to="/">DEFEND X</Logo>
            
            <NavLinks>
                <StyledLink to="/"> <Home size={18} /> HOME </StyledLink>
                <StyledLink to="/modes"> <Map size={18} /> MODES </StyledLink>
                <StyledLink to="/profile"> <User size={18} /> PROFILE </StyledLink>
                <StyledLink to="/leaderboard"> <List size={18} /> LEADERBOARD </StyledLink>
                <StyledLink to="/achievements"> <Award size={18} /> ACHIEVEMENTS </StyledLink>
            </NavLinks>
        </NavContainer>
    );
};

export default NavigationBar;