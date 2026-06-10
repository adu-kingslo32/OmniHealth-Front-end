import React from 'react';

export default function Logo({ size = 36 }) {
  return (
    <div
      className="bg-teal flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size, borderRadius: 10 }}
    >
      <svg viewBox="0 0 40 40" fill="none" style={{ width: size * 0.58, height: size * 0.58 }}>
        <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="2" opacity="0.35" />
        <rect x="17" y="9" width="6" height="22" rx="3" fill="white" />
        <rect x="9" y="17" width="22" height="6" rx="3" fill="white" />
        <circle cx="20" cy="20" r="4" fill="white" opacity="0.9" />
      </svg>
    </div>
  );
}
