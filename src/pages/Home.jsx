import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, BookOpen, ArrowRight } from 'lucide-react';
import DestinationsMarquee from '../components/DestinationsMarquee';
import WelcomeTicket from '../components/WelcomeTicket';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background"></div>
        <div className="container hero-content">
          <div className="hero-text animate-fade-in-up">
            <span className="hero-subtitle">Welcome to Culturo</span>
            <h1 className="hero-title">
              Discover the <span className="gradient-text-gold">Authentic</span><br />
              Moroccan Experience
            </h1>
            <p className="hero-description">
              Journey beyond the ordinary. Let us curate your perfect Moroccan voyage and uncover the forgotten stories of our vibrant culture.
            </p>
            <div className="hero-actions">
              <Link to="/recommender" className="btn btn-primary hover-lift delay-100">
                <Compass size={20} />
                Plan Your Voyage
              </Link>
              <Link to="/history" className="btn btn-secondary hover-lift delay-200">
                <BookOpen size={20} />
                Explore History
              </Link>
            </div>
          </div>
          
          <div className="hero-visual animate-fade-in-up delay-300">
            <WelcomeTicket />
          </div>
        </div>
      </section>

      {/* Destinations Marquee Section */}
      <section className="marquee-section section">
        <div className="container section-header">
          <h2>Famous <span className="gradient-text-gold">Destinations</span></h2>
          <p>Explore the diverse and breathtaking landscapes of Morocco.</p>
        </div>
        <DestinationsMarquee />
      </section>

      {/* Features Section */}
      <section className="features-section section container">
        <div className="section-header">
          <h2>Two Paths, One <span className="gradient-text">Beautiful</span> Country</h2>
          <p>Choose your journey and dive deep into what Morocco has to offer.</p>
        </div>
        
        <div className="features-grid">
          {/* Feature Card 1 */}
          <div className="feature-card glass-panel hover-lift">
            <div className="feature-icon-wrapper bg-red">
              <Compass size={32} color="white" />
            </div>
            <h3>Voyage Recommender</h3>
            <p>Tell us your preferences and let our app design the perfect itinerary for your trip to Morocco. Tailored for international tourists.</p>
            <Link to="/recommender" className="feature-link">
              Start Planning <ArrowRight size={16} />
            </Link>
          </div>

          {/* Feature Card 2 */}
          <div className="feature-card glass-panel hover-lift">
            <div className="feature-icon-wrapper bg-gold">
              <BookOpen size={32} color="white" />
            </div>
            <h3>Forgotten History</h3>
            <p>Delve into the rich, untold stories of Moroccan music, traditional clothing, and culinary arts that shaped the kingdom.</p>
            <Link to="/history" className="feature-link">
              Read Stories <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
