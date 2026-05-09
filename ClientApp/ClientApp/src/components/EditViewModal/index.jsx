import React from 'react';
import Modal from '../Modal';
import './EditViewModal.scss';

/**
 * EditViewModal Component
 * A reusable modal component that can display content in both edit and view (read-only) modes
 * 
 * @param {boolean} show - Controls modal visibility
 * @param {boolean} readOnly - If true, displays content in read-only mode
 * @param {function} onClose - Callback when modal is closed
 * @param {string} title - Modal title
 * @param {React.ReactNode} children - Content to display (form fields, etc.)
 * @param {string} styleName - Additional CSS class name
 */
const EditViewModal = ({ 
  show, 
  readOnly = false, 
  onClose, 
  title = readOnly ? 'View' : 'Edit',
  children,
  styleName = '' 
}) => {
  // Clone children and add readOnly prop to form fields
  const renderChildren = () => {
    if (!children) return null;
    
    // If readOnly is true, recursively clone children and disable inputs
    if (readOnly) {
      return React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        
        // Clone the child with disabled/readOnly props
        const childProps = {
          ...child.props,
          disabled: true,
          readOnly: true,
          style: {
            ...child.props.style,
            backgroundColor: '#f5f5f5',
            cursor: 'not-allowed',
          }
        };
        
        // If child has children, recursively process them
        if (child.props.children) {
          return React.cloneElement(child, childProps, 
            React.Children.map(child.props.children, (grandChild) => {
              if (!React.isValidElement(grandChild)) return grandChild;
              
              const grandChildProps = {
                ...grandChild.props,
                disabled: true,
                readOnly: true,
                style: {
                  ...grandChild.props.style,
                  backgroundColor: '#f5f5f5',
                  cursor: 'not-allowed',
                }
              };
              
              return React.cloneElement(grandChild, grandChildProps);
            })
          );
        }
        
        return React.cloneElement(child, childProps);
      });
    }
    
    return children;
  };

  return (
    <Modal show={show} styleName={`edit-view-modal ${styleName}`} onClose={onClose}>
      <div className="edit-view-modal-content">
        <div className="edit-view-modal-header">
          <h2 className="edit-view-modal-title">{title}</h2>
          {readOnly && (
            <span className="edit-view-modal-badge" title="Read-only mode">
              View Only
            </span>
          )}
        </div>
        <div className={`edit-view-modal-body ${readOnly ? 'read-only' : ''}`}>
          {renderChildren()}
        </div>
      </div>
    </Modal>
  );
};

export default EditViewModal;
