import React from 'react';
import styles from './LoadingIndicator.module.css';

const LoadingIndicator: React.FC = () => (
  <span className={`${styles.loadingIndicator} fs-button__loading-indicator`}>
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle
        className={styles.loadingCircle} cx="12" cy="12" r="10"
        fill="none" stroke="currentColor" strokeWidth="2"
      />
    </svg>
  </span>
);

export default LoadingIndicator;
