import React from 'react'
import "../styles/components/Icon.css";
const Icon = ({ iconName }) => {
  return (
    <div>
        <img
          src={`./assets/icons/${iconName}.png`}
          alt="icon"
        />
      </div>
  );
};

export default Icon;    