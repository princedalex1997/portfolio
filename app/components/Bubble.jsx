// components/Bubbles.js
import React from "react";
import styles from "./bubbles.css";

const Bubbles = () => {
  // Create multiple bubbles
  const bubbles = Array.from({ length: 20 });

  return (
    <div className={styles.bubbleContainer}>
      {bubbles.map((_, index) => (
        <div key={index} className={styles.bubble}></div>
      ))}
    </div>
  );
};

export default Bubbles;
