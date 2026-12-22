import React from 'react';

export const Button = ({ label, icon, className = '' }) => {
  return (
    <button
      className={`w-full cursor-pointer sm:w-auto px-5 py-2 bg-[#eeee] text-primary-2 font-medium rounded-md border  ${className}`}
    >
      <span className=' '>{label}</span>
      {icon && <span className=' '>{icon}</span>}
    </button>
  );
};
