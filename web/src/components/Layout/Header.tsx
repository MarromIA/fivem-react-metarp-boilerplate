// src/components/Layout/Header.tsx
import React from 'react';
import styles from './Header.module.scss';

export const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <h1>FiveM NUI Boilerplate</h1>
    </header>
  );
};
