import React from 'react';
import RecommenderWidget from '../components/RecommenderWidget';
import './Recommender.css';

const Recommender = () => {
  return (
    <div className="page-container container animate-fade-in-up">
      <div className="page-header text-center">
        <h1 className="page-title">
          Design Your <span className="gradient-text">Voyage</span>
        </h1>
        <p className="page-subtitle">
          Ready to dive deeper? Use the tool below to specify every detail of your dream Moroccan itinerary.
        </p>
      </div>

      <div className="recommender-page-content">
        <RecommenderWidget />
      </div>
    </div>
  );
};

export default Recommender;
