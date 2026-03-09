import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Compass } from 'lucide-react';
import './WelcomeTicket.css';

const WelcomeTicket = () => {
  const { user } = useAuth();
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <div className="ticket-float-wrapper" onClick={() => setIsFlipped(!isFlipped)}>
      <div className={`ticket-scene ${user || isFlipped ? 'is-autoflipped' : ''}`}>
        <div className="ticket-card">
          
          {/* FRONT - Premium Gold */}
          <div className="ticket-face ticket-front">
            <div className="moroccan-pattern-overlay"></div>
            <div className="ticket-content text-center">
              <Compass size={48} className="spin-slow mb-3" style={{ opacity: 0.9 }} />
              <h2 className="title-serif">Experience the Magic</h2>
              <p className="subtitle">Sign in to unlock your custom journey.</p>
            </div>
          </div>

          {/* BACK - Furious Warm Welcome Red */}
          <div className="ticket-face ticket-back">
            <div className="moroccan-pattern-overlay pattern-red"></div>
            
            {/* The Ticket Layout */}
            <div className="boarding-pass-layout">
              <div className="pass-header">
                <div className="morocco-flag">
                  <div className="flag-star"></div>
                </div>
                <h3>Royal Moroccan Airways</h3>
              </div>
              
              <div className="pass-body">
                <div className="welcome-message text-center w-100">
                  <h4 className="title-serif gold-text m-0">Marhaba!</h4>
                  <p className="small-text my-1">Welcome to the Kingdom of Light</p>
                </div>

                <div className="pass-details mt-3">
                  <div className="detail-group">
                    <span className="detail-label">Passenger</span>
                    <span className="detail-value">{user?.name || 'Honored Guest'}</span>
                  </div>
                  <div className="detail-group text-right">
                    <span className="detail-label">Origin</span>
                    <span className="detail-value">{user?.country || 'Europe'}</span>
                  </div>
                </div>

                <div className="pass-details mt-2">
                  <div className="detail-group">
                    <span className="detail-label">Class</span>
                    <span className="detail-value gold-text">VIP</span>
                  </div>
                  <div className="detail-group text-right">
                    <span className="detail-label">Destination</span>
                    <span className="detail-value text-xl">Morocco</span>
                  </div>
                </div>
              </div>

              <div className="pass-footer">
                <div className="barcode">|| | ||| | || ||| || | |</div>
                <div className="flight-id">CMN-RAK-2026</div>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
};

export default WelcomeTicket;
