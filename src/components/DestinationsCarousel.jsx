import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './DestinationsCarousel.css';

const destinations = [
  {
    id: 1,
    name: 'Marrakech',
    description: 'The Red City, known for its vibrant souks and majestic palaces.',
    image: 'https://images.unsplash.com/photo-1597826335805-4c6e94e77519?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 2,
    name: 'Sahara Desert',
    description: 'Endless golden dunes and unforgettable starlight nights.',
    image: 'https://images.unsplash.com/photo-1550064875-c54d7e9bcff0?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 3,
    name: 'Chefchaouen',
    description: 'The serene Blue Pearl tucked away in the Rif Mountains.',
    image: 'https://images.unsplash.com/photo-1573210134810-7607a7e3adca?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 4,
    name: 'Fes',
    description: 'The cultural and spiritual heart of Morocco, home to ancient medinas.',
    image: 'https://images.unsplash.com/photo-1553607559-01129b8c01b1?auto=format&fit=crop&q=80&w=1200'
  }
];

const DestinationsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % destinations.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + destinations.length) % destinations.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const currentDest = destinations[currentIndex];

  return (
    <div className="carousel-wrapper glass-panel">
      <div className="carousel-inner">
        
        {/* Navigation Buttons */}
        <button className="carousel-btn prev" onClick={handlePrev}>
          <ChevronLeft size={24} />
        </button>
        <button className="carousel-btn next" onClick={handleNext}>
          <ChevronRight size={24} />
        </button>

        {/* Slides */}
        <div className="carousel-slides">
          {destinations.map((dest, index) => (
            <div 
              key={dest.id} 
              className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
            >
              <div 
                className="slide-image" 
                style={{ backgroundImage: `url(${dest.image})` }}
              >
                <div className="slide-overlay"></div>
              </div>
              <div className={`slide-content ${index === currentIndex ? 'animate-fade-in-up' : ''}`}>
                <h3 className="gradient-text-gold">{dest.name}</h3>
                <p>{dest.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Indicators */}
        <div className="carousel-indicators">
          {destinations.map((_, idx) => (
            <button
              key={idx}
              className={`indicator ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => {
                if (!isAnimating && idx !== currentIndex) {
                  setIsAnimating(true);
                  setCurrentIndex(idx);
                  setTimeout(() => setIsAnimating(false), 500);
                }
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default DestinationsCarousel;
