import React from 'react';

// local imports
import './Modal.scss';

const Modal = ({ show, children, styleName, onClose }) => {

  return (
    <div className="modal-wrapper" style={{ display: show ? 'flex' : 'none'}}>
      <div className={`modal ${styleName}`}>
        {children}
        {onClose &&
        <button
          className="close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        }
      </div>
    </div>
  );
}
 
export default Modal;