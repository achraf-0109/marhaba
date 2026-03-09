import React from 'react';
import { BookOpen, Music, Coffee, Shirt } from 'lucide-react';
import './History.css';

const History = () => {
  const niches = [
    {
      id: 'music',
      title: 'Gnawa Music',
      icon: <Music size={24} />,
      desc: 'Discover the spiritual healing music tracing back to sub-Saharan Africa.',
      color: 'red'
    },
    {
      id: 'food',
      title: 'The Art of Tagine',
      icon: <Coffee size={24} />,
      desc: 'More than a dish, it is a historical vessel of slow-cooked Moroccan heritage.',
      color: 'gold'
    },
    {
      id: 'clothing',
      title: 'The Djellaba',
      icon: <Shirt size={24} />,
      desc: 'Tracing the threads of the traditional long, loose-fitting outer robe.',
      color: 'dark'
    }
  ];

  return (
    <div className="page-container container animate-fade-in-up">
      <div className="page-header text-center">
        <h1 className="page-title">
          Forgotten <span className="gradient-text-gold">History</span>
        </h1>
        <p className="page-subtitle">
          Explore the profound depth of Moroccan culture across music, culinary arts, and traditional wear.
        </p>
      </div>

      <div className="history-grid">
        {niches.map((niche, idx) => (
          <div key={idx} className={`history-card glass-panel border-top-${niche.color} hover-lift delay-${(idx+1)*100}`}>
            <div className={`history-icon bg-${niche.color}-subtle`}>
              {niche.icon}
            </div>
            <h2>{niche.title}</h2>
            <p>{niche.desc}</p>
            <button className="btn btn-secondary history-btn">Read Story</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
