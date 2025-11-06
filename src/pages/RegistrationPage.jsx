

import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

// --- ASSET IMPORTS ---
// Use the same character image for consistency
import LoginCharacterImage from '../assets/login_image.png'; 
import GoogleIconSource from '../assets/google_icon.png'; 
import FacebookIconSource from '../assets/facebook_icon.png'; 

// --- STYLED COMPONENTS (Reused from LoginPage.jsx) ---
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const AuthWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: var(--bg-primary);
  font-family: var(--font-pixel);
  padding: 20px;
`;

const AuthCard = styled(motion.div)`
  background-color: white; 
  border-radius: 20px;
  overflow: hidden; 
  display: flex;
  width: 90%;
  max-width: 1000px; 
  min-height: 500px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  animation: ${fadeIn} 0.5s ease-out;
`;

const ImagePanel = styled.div`
  flex: 1;
  background-color: #E6EBF5; 
  display: flex;
  justify-content: center;
  align-items: flex-end;
  position: relative;
  overflow: hidden;
`;

const CharacterImage = styled.img`
  width: 100%; 
  height: 100%; 
  object-fit: contain;
  transform: scale(1.1);
  filter: drop-shadow(0 5px 15px rgba(0, 0, 0, 0.3));
`;

const FormPanel = styled.div`
  flex: 1;
  background-color: white; 
  padding: 30px; 
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #333;
`;

const WelcomeHeader = styled.h2`
  font-size: 2.2rem;
  color: #333;
  margin-bottom: 20px; 
  letter-spacing: 2px;
  text-transform: uppercase;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 15px; 
  margin-bottom: 15px; 
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  color: #333;
  background-color: #f9f9f9;

  &:focus {
    outline: none;
    border-color: var(--purple-primary);
    box-shadow: 0 0 0 2px rgba(155, 89, 182, 0.2);
  }
`;

const FormRow = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 20px; 
  font-size: 0.9rem;
  align-items: center;
  color: #555;

  label { display: flex; align-items: center; cursor: pointer; }
  a { color: var(--purple-primary); text-decoration: none; }
`;

const RegisterButton = styled(motion.button)`
  width: 100%; 
  padding: 12px; 
  background-color: var(--color-rookie); /* Use Neon Green for Register button */
  color: black;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-family: inherit;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 15px; 
  box-shadow: 0 5px 15px rgba(57, 255, 20, 0.4);
  transition: background-color 0.3s ease;

  &:hover {
    background-color: var(--color-success);
  }
`;

const OrSeparator = styled.p`
  margin: 10px 0; 
  color: #888;
  font-size: 0.9rem;
  position: relative;
  width: 100%;
  text-align: center;

  &::before, &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 35%; 
    height: 1px;
    background-color: #ddd;
  }
  &::before { left: 0; }
  &::after { right: 0; }
`;

const SocialContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 10px;
  margin-bottom: 20px; 
`;

const SocialButton = styled(motion.button)`
  flex: 1;
  padding: 8px 15px; 
  background-color: #f0f0f0;
  color: #333;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 0.9rem;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: background-color 0.3s ease, border-color 0.3s ease;

  &:hover { background-color: #e5e5e5; border-color: #ccc; }
  img { margin-right: 5px; }
`;

// --- Main Component ---
const RegistrationPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = () => {
        console.log('Registration attempt:', { name, email, password });
        // Implement your registration logic here
    };

    return (
        <AuthWrapper>
            <AuthCard initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
                {/* Left Panel: Image */}
                <ImagePanel>
                    <CharacterImage src={LoginCharacterImage} alt="Cyberpunk Samurai Character" />
                </ImagePanel>

                {/* Right Panel: Form */}
                <FormPanel>
                    <WelcomeHeader>CREATE ACCOUNT</WelcomeHeader>
                    
                    <form onSubmit={e => { e.preventDefault(); handleRegister(); }} style={{width: '100%', maxWidth: '350px'}}>
                        
                        <Input 
                            type="text" 
                            placeholder="USERNAME (AGENT NAME)" 
                            required 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                        />
                        <Input 
                            type="email" 
                            placeholder="EMAIL ADDRESS" 
                            required 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                        />
                        <Input 
                            type="password" 
                            placeholder="PASSWORD" 
                            required 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                        />
                        
                        <FormRow>
                            <label>
                                <input type="checkbox" style={{marginRight: '5px'}} /> ACCEPT TERMS
                            </label>
                            {/* Removed Forgot Password, added Login link */}
                        </FormRow>

                        <RegisterButton type="submit" whileTap={{ scale: 0.98 }}>
                            REGISTER
                        </RegisterButton>
                        
                        <OrSeparator>or Sign up using</OrSeparator>

                        <SocialContainer>
                            <SocialButton whileTap={{ scale: 0.95 }}><img src={GoogleIconSource} alt="G" width="16" /> Google</SocialButton>
                            <SocialButton whileTap={{ scale: 0.95 }}><img src={FacebookIconSource} alt="F" width="16" /> Facebook</SocialButton>
                        </SocialContainer>
                    </form>

                    <p style={{textAlign: 'center', fontSize: '0.9rem', color: '#555'}}>
            Already an Agent? <NavLink to="/login" style={{color: 'var(--purple-primary)'}}>LOGIN HERE</NavLink>
          </p>
                </FormPanel>
            </AuthCard>
        </AuthWrapper>
    );
};

export default RegistrationPage;