import React, { useState } from 'react';
import { X, Globe, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ErrorPanel from './ErrorPanel';
import './AuthModal.css';

const europeanCountries = [
  // ... countries ...
  "Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czech Republic", 
  "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", 
  "Hungary", "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", 
  "Malta", "Netherlands", "Poland", "Portugal", "Romania", "Slovakia", 
  "Slovenia", "Spain", "Sweden", "United Kingdom", "Switzerland", "Norway"
];

const AuthModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState(null);
  const { login } = useAuth();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !country) {
      setError("Please provide your name and select your country of origin.");
      return;
    }
    setError(null);
    login({ name, country });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel animate-fade-in-up">
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="modal-header">
          <h2 className="gradient-text">Welcome to Culturo</h2>
          <p>Personalize your Moroccan journey.</p>
        </div>

        <ErrorPanel message={error} onClose={() => setError(null)} />

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label><User size={18} /> First Name</label>
            <input 
              type="text" 
              className="custom-input" 
              placeholder="e.g., Emily" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label><Globe size={18} /> Origin Country</label>
            <select 
              className="custom-select"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            >
              <option value="" disabled>Select your European country...</option>
              {europeanCountries.sort().map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary auth-submit">
            Enter the Kingdom
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
