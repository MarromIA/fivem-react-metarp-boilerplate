// src/components/UI/Input.tsx
import React from 'react';
import styles from './Input.module.scss';

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'number' | 'password' | 'email';
}

export const Input: React.FC<InputProps> = ({ 
  value, 
  onChange, 
  placeholder = '',
  type = 'text'
}) => {
  return (
    <input
      className={styles.input}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
};
