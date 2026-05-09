import React from 'react';

// local imports
import './Button.scss';

const Button = ({ label, clickHandler, styleName, disabled }) => {
  return (
    <button className={`button ${styleName}`} onClick={clickHandler} disabled={disabled}>{label}</button>
  );
}

export default Button
