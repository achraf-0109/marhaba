import React from 'react';
import './DestinationsMarquee.css';

const destinations = [
  { id: 1, name: 'Koutoubia Mosque, Marrakech', image: '/images/marrakech.png' },
  { id: 2, name: 'Hassan II Mosque, Casablanca', image: '/images/casablanca.png' },
  { id: 3, name: 'Bab Boujloud, Fes', image: '/images/fes.png' },
  { id: 4, name: 'Ksar of Ait Benhaddou', image: '/images/ait_benhaddou.png' },
  { id: 5, name: 'Hassan Tower, Rabat', image: '/images/rabat.png' },
  { id: 6, name: 'Medina of Chefchaouen', image: '/images/chefchaouen.png' },
];

// Duplicate the array to create a seamless infinite looping effect
const loopedDestinations = [...destinations, ...destinations];

const DestinationsMarquee = () => {
  return (
    <div className="marquee-container">
      <div className="marquee-track">
        {loopedDestinations.map((dest, index) => (
          <div key={`${dest.id}-${index}`} className="marquee-item glass-panel">
            <div 
              className="marquee-image" 
              style={{ backgroundImage: `url(${dest.image})` }}
            >
              <div className="marquee-overlay">
                <h4>{dest.name}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DestinationsMarquee;
