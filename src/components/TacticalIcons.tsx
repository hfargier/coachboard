import React from 'react';
// Ajout de Rect dans l'import ci-dessous
import { Group, Circle, Line, Text, Rect } from 'react-konva'; 
import { JSA } from '../constants';

/**
 * Icône Joueur (Vue du ciel avec orientation)
 */
export const TacticalPlayerIcon: React.FC<{ color: string, label: string }> = ({ color, label }) => (
    <Group>
        <Line
            points={[-20, 5, 0, -15, 20, 5]}
            stroke={color}
            strokeWidth={4}
            tension={0.5}
            lineCap="round"
        />
        <Circle radius={15} fill={color} stroke="#000" strokeWidth={2} />
        <Text 
            text={label} 
            x={-7} y={-7} 
            fill="#000" 
            fontStyle="bold" 
            fontSize={12} 
        />
        <Circle y={-18} radius={3} fill={color} />
    </Group>
);

/**
 * Icône Ballon (Stylisée)
 */
export const TacticalBallIcon: React.FC = () => (
    <Group>
        <Circle 
            radius={12} 
            fill={JSA.textLight} 
            stroke="#666" 
            strokeWidth={1} 
            shadowBlur={10} 
            shadowColor="white" 
        />
        <Line points={[-8, 0, 8, 0]} stroke="#ccc" strokeWidth={1}/>
        <Line points={[0, -8, 0, 8]} stroke="#ccc" strokeWidth={1}/>
    </Group>
);

/**
 * Icône Caddie de ballons
 */
export const TacticalCaddieIcon: React.FC = () => (
    <Group>
        {/* Le bac du caddie */}
        <Rect 
            x={-15} y={-15} 
            width={30} height={30} 
            fill="#444" 
            stroke="#888" 
            strokeWidth={2} 
            cornerRadius={3} 
        />
        {/* Structure croisée à l'intérieur */}
        <Line points={[-15, -15, 15, 15]} stroke="#666" strokeWidth={1} />
        <Line points={[-15, 15, 15, -15]} stroke="#666" strokeWidth={1} />
        {/* Effet "rempli de ballons" */}
        <Circle radius={10} fill={JSA.primary} opacity={0.3} />
    </Group>
);

/**
 * Icône Plot / Cône
 */
export const TacticalConeIcon: React.FC = () => (
    <Group>
        <Circle radius={12} fill="#ff4400" stroke="#000" strokeWidth={1} />
        <Circle radius={6} fill="#fff" opacity={0.5} />
    </Group>
);