import React from 'react';
import { useSelector } from 'react-redux';

const GradientButton = ({ children, onClick, className = '', disabled }) => {
    const { darkMode } = useSelector((s) => s.ui);
    const gradient = darkMode
        ? 'conic-gradient(from 0deg, #ffffff, #737373, #ffffff)'
        : 'conic-gradient(from 0deg, #a5b4fc, #6366f1, #8b5cf6, #a5b4fc)';

    return (
        <div className={`relative inline-block p-[2px] rounded-xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 active:scale-95 group ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
            {/* Spinning Gradient Border */}
            <div style={{ background: gradient, animation: 'spin-gradient 4s linear infinite', position: 'absolute', inset: 0 }}>
            </div>

            {/* Button Content */}
            <button
                onClick={onClick}
                disabled={disabled}
                className={`relative z-10 w-full h-full rounded-xl px-8 py-3.5 font-bold text-sm flex items-center justify-center gap-2 transition-colors hover:bg-opacity-90 ${className}`}
                style={{ background: darkMode ? '#000000' : '#ffffff', color: 'var(--text-primary)' }}
            >
                {children}
            </button>
        </div>
    );
};

export default GradientButton;

