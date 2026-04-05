// src/components/Button/Button.jsx

import React from 'react';

const Button = ({ label, onClick, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`bg-yellow-800 hover:bg-yellow-600 px-6 py-3 text-sm sm:text-base font-bold rounded-full transition-all ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;
