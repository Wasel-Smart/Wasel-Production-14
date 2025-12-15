import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  animated?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ animated = false, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* The Globe */}
    <motion.circle 
        cx="50" 
        cy="50" 
        r="48" 
        fill="currentColor" 
        className="text-primary/10"
    />

    {/* Main "W" Arc - The Brand */}
    <motion.path
      d="M25 60 A 40 40, 0, 0, 1, 50 30 A 40 40, 0, 0, 0, 75 60"
      stroke="currentColor"
      className="text-primary"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />

    {/* Supporting Network Arcs */}
    <motion.path
      d="M10 40 A 60 60, 0, 0, 1, 90 40"
      stroke="currentColor"
      className="text-primary/50"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
    />
    <motion.path
      d="M20 75 A 50 50, 0, 0, 0, 80 75"
      stroke="currentColor"
      className="text-primary/50"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.5, delay: 0.4, ease: "easeInOut" }}
    />

    {/* Animated Pulse/Dot for Live Effect */}
    {animated && (
        <motion.circle 
            cx="25" 
            cy="60" 
            r="3"
            fill="currentColor" 
            className="text-primary"
        >
            <animateMotion 
                dur="6s" 
                repeatCount="indefinite" 
                path="M25 60 A 40 40, 0, 0, 1, 50 30 A 40 40, 0, 0, 0, 75 60" 
                rotate="auto" 
            />
        </motion.circle>
    )}
  </svg>
);
