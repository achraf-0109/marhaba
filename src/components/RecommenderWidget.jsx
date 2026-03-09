import React, { useState } from 'react';
import { Compass, MapPin, User, Search, X, Clock, Navigation } from 'lucide-react';
import ErrorPanel from './ErrorPanel';
import './RecommenderWidget.css';

const RecommenderWidget = () => {
  const [formData, setFormData] = useState({
    city: '',
    vibe: '',
    duration: '',
    interests: ''
  });
  const [results, setResults] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [error, setError] = useState(null);

  const getRecommendations = (city) => {
    const data = {
      'Marrakech': [
        { 
          id: 1, 
          name: "Jardin Majorelle", 
          img: "https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=800",
          desc: "A stunning two-and-a-half-acre botanical garden and artist's landscape garden created by French Orientalist artist Jacques Majorelle.",
          dist: "3.5 km", 
          taxiTime: "12 mins",
          // Directions from Gare de Marrakech to Jardin Majorelle
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13586.685324021464!2d-8.016335133642345!3d31.631024564883395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xdafef029e2480e7%3A0x867204439c289945!2sGare%20de%20Marrakech!3m2!1d31.6299!2d-8.0189!4m5!1s0xdafef113702e867%3A0x6b2e1bf7993a4bc!2sJardin%20Majorelle!3m2!1d31.6317!2d-8.0033!5e0!3m2!1sen!2sma!4v1710000000000!5m2!1sen!2sma"
        },
        { 
          id: 2, 
          name: "Bahia Palace", 
          img: "https://images.unsplash.com/photo-1596484391300-844697ec2631?auto=format&fit=crop&q=80&w=800",
          desc: "A beautiful palace and a set of gardens built in the late 19th century, intended to be the greatest palace of its time.",
          dist: "4.2 km", 
          taxiTime: "15 mins",
          // Directions from Gare de Marrakech to Bahia Palace
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13587.498418386175!2d-8.0101443243741!3d31.621453473489824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xdafef029e2480e7%3A0x867204439c289945!2sGare%20de%20Marrakech!3m2!1d31.6299!2d-8.0189!4m5!1s0xdafef029e2480e7%3A0x867204439c289945!2sBahia%20Palace!3m2!1d31.6214!2d-7.9841!5e0!3m2!1sen!2sma!4v1710000045000!5m2!1sen!2sma"
        }
      ],
      'Fes': [
        { 
          id: 3, 
          name: "Bou Inania Madrasa", 
          img: "/images/bou_inania.jpg",
          desc: "A madrasa in Fes, Morocco, founded in 1351–56 AD by Abu Inan Faris. It is widely acknowledged as an high point of Marinid architecture.",
          dist: "2.1 km", 
          taxiTime: "8 mins",
          // Directions from Gare de Fès to Bou Inania Madrasa
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13227.938373282!2d-5.00341072437435!3d34.06456747315589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xd9f8b49377a064b%3A0xe104cfc57a79e49b!2sGare%20de%20F%C3%A8s!3m2!1d34.0489!2d-5.0011!4m5!1s0xd9f8b49377a064b%3A0xe104cfc57a79e49b!2sBou%20Inania%20Madrasa!3m2!1d34.0645!2d-4.9734!5e0!3m2!1sen!2sma!4v1710000090000!5m2!1sen!2sma"
        }
      ],
      'Casablanca': [
        { 
          id: 4, 
          name: "Hassan II Mosque", 
          img: "https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=800",
          desc: "The largest mosque in Morocco, second largest in Africa, and the 7th largest in the world. Its minaret is the second world's tallest minaret.",
          dist: "5.8 km", 
          taxiTime: "20 mins",
          // Directions from Casa-Voyageurs to Hassan II Mosque
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13296.223838186175!2d-7.6353916243745!3d33.60670087311728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xda7d29ae5555555%3A0x7d29ae555555555!2sCasa-Voyageurs!3m2!1d33.589!2d-7.589!4m5!1s0xda7d29ae5555555%3A0x7d29ae555555555!2sHassan%20II%20Mosque!3m2!1d33.6067!2d-7.632!5e0!3m2!1sen!2sma!4v1710000135000!5m2!1sen!2sma"
        }
      ]
    };
    return data[city] || [];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.city) {
      setError("Please select a destination city before planning your voyage.");
      return;
    }
    setError(null);
    setResults(getRecommendations(formData.city));
    setSelectedPlace(null);
  };

  return (
    <div className="recommender-container">
      <div className="recommender-widget glass-panel">
        <div className="widget-header">
          <h2 className="gradient-text">Design Your Voyage</h2>
          <p>Tell us your ideal experience and let us craft a tailored itinerary.</p>
        </div>
        
        <form className="recommender-form-inline" onSubmit={handleSubmit}>
          <div className="form-group-inline">
            <label><MapPin size={16} /> Destination City</label>
            <select 
              className="custom-select" 
              value={formData.city}
              onChange={(e) => setFormData({...formData, city: e.target.value})}
              required
            >
              <option value="" disabled>Select City...</option>
              <option value="Marrakech">Marrakech</option>
              <option value="Fes">Fes</option>
              <option value="Casablanca">Casablanca</option>
              <option value="Rabat">Rabat</option>
              <option value="Tangier">Tangier</option>
            </select>
          </div>

          <div className="form-group-inline">
            <label><User size={16} /> Vibe</label>
            <select 
              className="custom-select" 
              value={formData.vibe}
              onChange={(e) => setFormData({...formData, vibe: e.target.value})}
            >
              <option value="" disabled>Select...</option>
              <option value="luxury">Luxury (Spas)</option>
              <option value="adventure">Desert Adventure</option>
              <option value="cultural">Culture</option>
            </select>
          </div>

          <div className="form-group-inline flex-grow">
            <label><Search size={16} /> Interests</label>
            <input 
              type="text" 
              className="custom-input" 
              placeholder="e.g., Souks, Surfing..." 
              value={formData.interests}
              onChange={(e) => setFormData({...formData, interests: e.target.value})}
            />
          </div>

          <button type="submit" className="btn btn-primary widget-submit">
            <Compass size={18} /> Plan
          </button>
        </form>

        <ErrorPanel message={error} onClose={() => setError(null)} />
      </div>

      {results && results.length > 0 && (
        <div className="results-panel animate-fade-in-up mt-4">
          <h3 className="results-title title-serif text-center mb-4">Discovery in {formData.city}</h3>
          <p className="text-center mb-4 opacity-70">Click a place to see the full itinerary and travel details.</p>
          <div className="results-grid">
            {results.map((place) => (
              <div 
                key={place.id} 
                className="result-card-compact glass-panel hover-lift"
                onClick={() => setSelectedPlace(place)}
              >
                <div className="result-image-square">
                  <img src={place.img} alt={place.name} />
                  <div className="card-overlay">
                    <h4>{place.name}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Place Detail Modal */}
      {selectedPlace && (
        <div className="modal-overlay" onClick={() => setSelectedPlace(null)}>
          <div className="modal-content place-detail-modal glass-panel animate-fade-in-up" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPlace(null)}>
              <X size={24} />
            </button>
            
            <div className="place-detail-header">
              <img src={selectedPlace.img} alt={selectedPlace.name} className="place-hero-img" />
              <div className="place-title-badge">
                <h2 className="title-serif">{selectedPlace.name}</h2>
              </div>
            </div>

            <div className="place-detail-body">
              <p className="place-desc">{selectedPlace.desc}</p>
              
              <div className="itinerary-stats">
                <div className="stat-item">
                  <span className="stat-label"><Navigation size={12} className="inline mr-1" /> From Station</span>
                  <span className="stat-value">{selectedPlace.dist}</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-label"><Clock size={12} className="inline mr-1" /> Taxi Time</span>
                  <span className="stat-value">{selectedPlace.taxiTime}</span>
                </div>
              </div>

              <div className="map-container">
                <h4 className="mb-2"><MapPin size={16} /> Optimized Travel Route</h4>
                <div className="map-embed-large">
                  <MapIframe 
                    title={`Itinerary map for ${selectedPlace.name}`}
                    src={selectedPlace.mapUrl} 
                  />
                </div>
                <p className="map-footnote mt-3">The blue line shows the fastest route from the train station.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MapIframe = ({ title, src }) => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && (
        <div className="map-loading-overlay">
          <Compass className="animate-spin text-gold" size={32} style={{ color: 'var(--color-gold)' }} />
          <div className="map-skeleton"></div>
          <p className="mt-2 text-sm opacity-60">Drawing your itinerary...</p>
        </div>
      )}
      <iframe 
        title={title}
        src={src} 
        width="100%" 
        height="200" 
        style={{border:0, borderRadius: '12px', opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease'}} 
        allowFullScreen="" 
        loading="lazy" 
        onLoad={() => setLoading(false)}
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </>
  );
};

export default RecommenderWidget;
