import React from 'react';

const GlassCard = ({ children, className = "", animate = false, delay = "0s" }) => {
  return (
    <div
      className={`glass-card p-6 ${animate ? 'animate-float' : ''} ${className}`}
      style={animate ? { animationDelay: delay } : {}}
    >
      {children}
    </div>
  );
};

export default GlassCard;
