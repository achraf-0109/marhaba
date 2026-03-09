import React from 'react';
import { AlertCircle, X } from 'lucide-react';
import './ErrorPanel.css';

const ErrorPanel = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="error-panel-wrapper animate-fade-in">
      <div className="error-panel glass-panel">
        <div className="error-icon">
          <AlertCircle size={24} />
        </div>
        <div className="error-content">
          <h4>Something went wrong</h4>
          <p>{message}</p>
        </div>
        <button className="error-close" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default ErrorPanel;
