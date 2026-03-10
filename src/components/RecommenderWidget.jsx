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
          img: "https://www.communesmaroc.com/media/Marrakech/park/Jardin_Majorelle_NfcUWMPA8OUtKqMs.jpg",
          desc: "A stunning two-and-a-half-acre botanical garden and artist's landscape garden created by French Orientalist artist Jacques Majorelle.",
          dist: "3.5 km", 
          taxiTime: "12 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13586.685324021464!2d-8.016335133642345!3d31.631024564883395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xdafef029e2480e7%3A0x867204439c289945!2sGare%20de%20Marrakech!3m2!1d31.6299!2d-8.0189!4m5!1s0xdafef113702e867%3A0x6b2e1bf7993a4bc!2sJardin%20Majorelle!3m2!1d31.6317!2d-8.0033!5e0!3m2!1sen!2sma!4v1710000000000!5m2!1sen!2sma"
        },
        { 
          id: 2, 
          name: "Bahia Palace", 
          img: "https://skjtravel.com/images/Marrakech/palace15.jpg",
          desc: "A beautiful palace and a set of gardens built in the late 19th century, intended to be the greatest palace of its time.",
          dist: "4.2 km", 
          taxiTime: "15 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13587.498418386175!2d-8.0101443243741!3d31.621453473489824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xdafef029e2480e7%3A0x867204439c289945!2sGare%20de%20Marrakech!3m2!1d31.6299!2d-8.0189!4m5!1s0xdafef029e2480e7%3A0x867204439c289945!2sBahia%20Palace!3m2!1d31.6214!2d-7.9841!5e0!3m2!1sen!2sma!4v1710000045000!5m2!1sen!2sma"
        },
        { 
          id: 7, 
          name: "Koutoubia Mosque", 
          img: "https://images.unsplash.com/photo-1678292410243-b74c38d05c33?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fExhJTIwS291dG91YmlhfGVufDB8fDB8fHww",
          desc: "The largest mosque in Marrakech, its minaret is the blueprint for the Giralda in Seville and the Hassan Tower in Rabat.",
          dist: "2.8 km", 
          taxiTime: "10 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13587!2d-8!3d31!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xdafef!2sGare%20de%20Marrakech!3m2!1d31.6!2d-8!4m5!1s0xdafef!2sKoutoubia!3m2!1d31.6!2d-7.9!5e0!3m2!1sen!2sma!4v1710000045001"
        }
      ],
      'Fes': [
        { 
          id: 3, 
          name: "Bou Inania Madrasa", 
          img: "https://thinkmorocco.com/wp-content/uploads/2020/03/Bou-Inania-Madrasa-1-1024x683.jpg",
          desc: "A masterpiece of Marinid architecture, this 14th-century madrasa features intricate cedar carvings and zellij tilework.",
          dist: "2.1 km", 
          taxiTime: "8 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13227.938373282!2d-5.00341072437435!3d34.06456747315589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xd9f8b49377a064b%3A0xe104cfc57a79e49b!2sGare%20de%20F%C3%A8s!3m2!1d34.0489!2d-5.0011!4m5!1s0xd9f8b49377a064b%3A0xe104cfc57a79e49b!2sBou%20Inania%20Madrasa!3m2!1d34.0645!2d-4.9734!5e0!3m2!1sen!2sma!4v1710000090000!5m2!1sen!2sma"
        },
        { 
          id: 5, 
          name: "Al-Attarine Madrasa", 
          img: "https://1.bp.blogspot.com/-V8VxmA4Dc8w/VyA5DdhDO1I/AAAAAAABBpI/GjGBIZKOgzEBgFM_AQju_PwqN87dL1tgQCLcB/s1600/Morocco%2B126.JPG",
          desc: "Located at the edge of the spice market, this beauty showcases some of the most delicate decorations in the city.",
          dist: "2.5 km", 
          taxiTime: "10 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13227.938373282!2d-5.00341072437435!3d34.06456747315589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xd9f8b49377a064b%3A0xe104cfc57a79e49b!2sGare%20de%20F%C3%A8s!3m2!1d34.0489!2d-5.0011!4m5!1s0xd9f70689b1451f2f%3A0x6b2e1bf7993a4bc!2sAl-Attarine%20Madrasa!3m2!1d34.0651!2d-4.9729!5e0!3m2!1sen!2sma!4v1710000090001!5m2!1sen!2sma"
        },
        { 
          id: 6, 
          name: "University of al-Qarawiyyin", 
          img: "https://www.holidify.com/images/cmsuploads/compressed/Al_Quaraouiyine_20230217000845.jpg",
          desc: "Founded in 859 AD, it is considered the oldest continuously operating university in the world.",
          dist: "2.7 km", 
          taxiTime: "12 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13227.938373282!2d-5.00341072437435!3d34.06456747315589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xd9f8b49377a064b%3A0xe104cfc57a79e49b!2sGare%20de%20F%C3%A8s!3m2!1d34.0489!2d-5.0011!4m5!1s0xd9f7069000000000%3A0x867204439c289945!2sUniversity%20of%20al-Qarawiyyin!3m2!1d34.0648!2d-4.9737!5e0!3m2!1sen!2sma!4v1710000090002!5m2!1sen!2sma"
        }
      ],
      'Casablanca': [
        { 
          id: 4, 
          name: "Hassan II Mosque", 
          img: "https://image.arrivalguides.com/x/12/8372246ab2c6af6f965125b9b8ea6c19.jpg",
          desc: "The largest mosque in Morocco, its minaret is the second tallest in the world.",
          dist: "5.8 km", 
          taxiTime: "20 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13296.223838186175!2d-7.6353916243745!3d33.60670087311728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xda7d29ae5555555%3A0x7d29ae555555555!2sCasa-Voyageurs!3m2!1d33.589!2d-7.589!4m5!1s0xda7d29ae5555555%3A0x7d29ae555555555!2sHassan%20II%20Mosque!3m2!1d33.6067!2d-7.632!5e0!3m2!1sen!2sma!4v1710000135000!5m2!1sen!2sma"
        },
        { 
          id: 8, 
          name: "Quartier Habous", 
          img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/1f/26/b2/quartier-habous.jpg?w=1200&h=-1&s=1",
          desc: "A charming neighborhood built by the French with traditional Moroccan architectural elements, known as the 'new medina'.",
          dist: "3.2 km", 
          taxiTime: "12 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13296!2d-7.6!3d33.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xda7d!2sCasa-Voyageurs!3m2!1d33.6!2d-7.6!4m5!1s0xda7d!2sHabous!3m2!1d33.58!2d-7.61!5e0!3m2!1sen!2sma!4v1710000135001"
        },
        { 
          id: 9, 
          name: "Parc Ligue Arabe", 
          img: "https://www.welovebuzz.com/wp-content/uploads/2021/05/parc_ligue_arabe2_1.jpeg",
          desc: "The largest park in the city, recently renovated, offering a peaceful green escape with palm-lined avenues.",
          dist: "2.5 km", 
          taxiTime: "8 mins",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13296!2d-7.6!3d33.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0xda7d!2sCasa-Voyageurs!3m2!1d33.6!2d-7.6!4m5!1s0xda7d!2sParc!3m2!1d33.59!2d-7.62!5e0!3m2!1sen!2sma!4v1710000135002"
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
          <h3 className="results-title title-serif text-center mb-4">
            Discovery in {formData.city} <span className="opacity-50">({results.length} Sites)</span>
          </h3>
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
        <PlaceModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
        />
      )}
    </div>
  );
};

const PlaceModal = ({ place, onClose }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content place-detail-modal glass-panel animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="place-detail-header">
          <img src={place.img} alt={place.name} className="place-hero-img" />
          <div
            className={`place-title-badge ${isExpanded ? 'is-expanded' : ''}`}
            onClick={() => setIsExpanded(prev => !prev)}
            role="button"
            aria-expanded={isExpanded}
          >
            <div className="badge-content">
              <h2 className="title-serif">{place.name}</h2>
              <span className={`badge-chevron ${isExpanded ? 'rotated' : ''}`}>▼</span>
            </div>
          </div>
        </div>

        <div className={`place-detail-body-slide ${isExpanded ? 'is-open' : ''}`}>
          <p className="place-desc">{place.desc}</p>

          <div className="itinerary-stats">
            <div className="stat-item">
              <span className="stat-label"><Navigation size={12} className="inline mr-1" /> From Station</span>
              <span className="stat-value">{place.dist}</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-label"><Clock size={12} className="inline mr-1" /> Taxi Time</span>
              <span className="stat-value">{place.taxiTime}</span>
            </div>
          </div>

          <div className="map-container">
            <h4 className="mb-2"><MapPin size={16} /> Optimized Travel Route</h4>
            <div className="map-embed-large">
              <MapIframe
                title={`Itinerary map for ${place.name}`}
                src={place.mapUrl}
              />
            </div>
          </div>
        </div>
      </div>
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
      <div className="map-crop-container">
        <iframe 
          title={title}
          src={src} 
          width="100%" 
          height="350" 
          style={{
            border: 0, 
            borderRadius: '0', 
            opacity: loading ? 0 : 1, 
            transition: 'opacity 0.5s ease',
          }} 
          allowFullScreen="" 
          loading="lazy" 
          onLoad={() => setLoading(false)}
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </>
  );
};

export default RecommenderWidget;