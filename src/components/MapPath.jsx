

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

// --- Styled Components ---

const PathSVG = styled.svg`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: visible; 
    z-index: 5;
`;

const AnimatedPath = styled(motion.path)` 
    /* Style based on Rookie Mode aesthetics */
    stroke: ${props => props.$isCompleted ? 'white' : 'var(--color-rookie)'};
    stroke-width: 8; 
    stroke-linecap: round;
    fill: none;
    transition: stroke 0.3s ease;
    
    /* Subtle glow for the path */
    filter: drop-shadow(0 0 5px rgba(57, 255, 20, 0.6)); 
`;

// --- Main Component ---

const MapPath = ({ levels, userProgress, mode }) => {
    const paths = [];
    const completedLevels = new Set(userProgress?.completed_levels || []);
    const NODE_CENTER_OFFSET = 40; 

    levels.forEach(currentLevel => {
        const x1 = currentLevel.left + NODE_CENTER_OFFSET;
        const y1 = currentLevel.top + NODE_CENTER_OFFSET;

        (currentLevel.connects_to || []).forEach(targetId => {
            const targetLevel = levels.find(l => l.id === targetId);

            if (targetLevel) {
                const x2 = targetLevel.left + NODE_CENTER_OFFSET;
                const y2 = targetLevel.top + NODE_CENTER_OFFSET;
                
                const isPathCompleted = completedLevels.has(currentLevel.id);

             
                const isDownward = y2 > y1;
                
                const cp1_x = isDownward ? x1 + 150 : x1 - 100;
                const cp1_y = y1 + 50; 
                const cp2_x = isDownward ? x2 - 100 : x2 + 100;
                const cp2_y = y2 - 50;
                
                const dPath = `M ${x1} ${y1} C ${cp1_x} ${cp1_y}, ${cp2_x} ${cp2_y}, ${x2} ${y2}`;

                paths.push({
                    key: `${currentLevel.id}-${targetId}`,
                    d: dPath, // The winding path
                    isCompleted: isPathCompleted,
                });
            }
        });
    });

    return (
        <PathSVG>
            {paths.map(path => (
                <AnimatedPath
                    key={path.key}
                    d={path.d} 
                    $isCompleted={path.isCompleted}
                    $mode={mode} 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />
            ))}
        </PathSVG>
    );
};

export default MapPath;