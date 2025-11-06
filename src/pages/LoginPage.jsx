

import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

// --- ASSET IMPORTS ---
// IMPORTANT: Place Image 2 as 'login_character.png' in your src/assets folder
import LoginCharacterImage from '../assets/login_image.png';
// You'll need these icons in your assets folder or replace with text
import GoogleIconSource from '../assets/google_icon.png'; 
import FacebookIconSource from '../assets/facebook_icon.png';

// --- KEYFRAME ANIMATIONS ---
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// --- STYLED COMPONENTS ---

const AuthWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: var(--bg-primary); /* Your deep purple background */
  font-family: var(--font-pixel); /* Your pixel font */
  padding: 20px;
`;

const AuthCard = styled(motion.div)`
  background-color: white; /* Base for the card */
  border-radius: 20px;
  overflow: hidden; /* Ensures rounded corners clip content */
  display: flex;
  width: 90%;
  max-width: 1000px; /* Adjust max-width as per your design */
  min-height: 500px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  animation: ${fadeIn} 0.5s ease-out;
`;

const ImagePanel = styled.div`
  flex: 1;
  background-color: #E6EBF5; /* Light blue/gray background for the image side */
  display: flex;
  justify-content: center;
  align-items: flex-end; /* Align character to the bottom */
  position: relative;
  overflow: hidden; /* Ensure character doesn't overflow */
`;

const CharacterImage = styled.img`
  width: 100%; /* Adjust to make character fit well */
  height: 100%; /* Make it fill the height */
  object-fit: contain; /* Ensure the image is contained without cropping */
  transform: scale(1.1); /* Slightly enlarge to fill space, adjust as needed */
  filter: drop-shadow(0 5px 15px rgba(0, 0, 0, 0.3)); /* Soft shadow for character */
`;

const FormPanel = styled.div`
  flex: 1;
  background-color: white; /* White background for the form side */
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
  margin-bottom: 25px;
  font-size: 0.9rem;
  align-items: center;
  color: #555;

  label {
    display: flex;
    align-items: center;
    cursor: pointer;
  }
  a {
    color: var(--purple-primary);
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;

const LoginButton = styled(motion.button)`
  width: 100%; /* Adjusted to match form width */
  padding: 15px;
  background-color: var(--purple-primary); /* Your button color */
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-family: inherit;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 20px;
  box-shadow: 0 5px 15px rgba(155, 89, 182, 0.4);
  transition: background-color 0.3s ease;

  &:hover {
    background-color: var(--purple-accent);
  }
  &:active {
    background-color: #7b24a3; /* Darker purple on click */
  }
`;

const OrSeparator = styled.p`
  margin: 15px 0;
  color: #888;
  font-size: 0.9rem;
  position: relative;
  width: 100%;
  text-align: center;

  &::before, &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 35%; /* Adjust line length */
    height: 1px;
    background-color: #ddd;
  }

  &::before {
    left: 0;
  }
  &::after {
    right: 0;
  }
`;

const SocialContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 10px;
  margin-bottom: 30px;
`;

const SocialButton = styled(motion.button)`
  flex: 1;
  padding: 10px 15px;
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

  &:hover {
    background-color: #e5e5e5;
    border-color: #ccc;
  }
  img {
    margin-right: 5px;
  }
`;

// --- Main Component ---
const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        console.log('Login attempt:', { email, password });
        // Implement your login logic here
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
                    <WelcomeHeader>WELCOME BACK</WelcomeHeader>

                    <form onSubmit={e => { e.preventDefault(); handleLogin(); }} style={{ width: '100%', maxWidth: '350px' }}>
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
                                <input type="checkbox" style={{ marginRight: '5px' }} /> REMEMBER ME
                            </label>
                            <a href="#">FORGOT PASSWORD ?</a>
                        </FormRow>

                        <LoginButton type="submit" whileTap={{ scale: 0.98 }}>
                            LOGIN
                        </LoginButton>

                        <OrSeparator>or Sign in using</OrSeparator>

                        <SocialContainer>
                            {/* Ensure you have these image assets or replace with text/icons */}
                            <SocialButton whileTap={{ scale: 0.95 }}>
                                <img src={GoogleIconSource} alt="G" width="16" /> Google
                            </SocialButton>
                            <SocialButton whileTap={{ scale: 0.95 }}>
                                <img src={FacebookIconSource} alt="F" width="16" /> Facebook
                            </SocialButton>
                        </SocialContainer>
                    </form>

                    <p style={{textAlign: 'center', fontSize: '0.9rem', color: '#555'}}>
            New User? <NavLink to="/register" style={{color: 'var(--purple-primary)'}}>REGISTER HERE</NavLink>
          </p>
                </FormPanel>
            </AuthCard>
        </AuthWrapper>
    );
};

export default LoginPage;