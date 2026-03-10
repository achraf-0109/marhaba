import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Music, Coffee, Shirt, ArrowLeft, MapPin } from 'lucide-react';
import './History.css';

const History = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const { isSpeaking, speak, stop } = useLoreNarration();

  // Stop narration whenever user picks a different city
  const handleCityChange = (id) => { stop(); setSelectedCity(id); };

  const cities = [
    { 
      id: 'marrakech', 
      name: 'Marrakech', 
      monument: 'Koutoubia Mosque', 
      image: '/images/marrakech.png',
      lore: `In the heart of the Maghreb, where the Atlas Mountains bow to the plains, Marrakech rises like a fever dream. Called الحمراء — "The Red City" — its earthen walls flush crimson at dusk, burning with the memory of Berber sultans. Here, the air is loud with history: the chants of Gnawa healers, the hammers of copper artisans, the seductive perfume of orange blossom and spice drifting from the souks. Marrakech does not simply exist; it breathes, ancient and electric at once.`,
      topics: [
        { id: 'music', title: 'Gnawa Music', icon: <Music size={24} />, desc: 'Spiritual healing music tracing back to sub-Saharan Africa.', color: 'red' },
        { id: 'food', title: 'The Art of Tagine', icon: <Coffee size={24} />, desc: 'A historical vessel of slow-cooked Moroccan heritage.', color: 'gold', image: '/images/moroccan_food.jpg' }
      ]
    },
    { 
      id: 'fes', 
      name: 'Fes', 
      monument: 'Bab Boujloud', 
      image: '/images/fes.png',
      lore: `Before time learned to write, Fes was already ancient. Founded in 789 AD by Idris I, this labyrinthine city is perhaps the most perfectly preserved medieval Islamic metropolis on Earth. Walk its 9,000 winding alleys and you traverse centuries: the hum of scholars at al-Qarawiyyin, the oldest university in the world; the shimmering geometry of Bab Boujloud at dawn; the rising scent of earth and leather from the tanneries unchanged since the eleventh century. Fes is not a destination — it is a revelation.`,
      topics: [
        { id: 'crafts', title: 'Zellij Art', icon: <BookOpen size={24} />, desc: 'The mathematical precision of Moroccan mosaic tilework.', color: 'dark', image: 'https://media.istockphoto.com/id/1767450382/photo/moroccan-traditional-colorful-concrete-tiles-called-zellij-abstract-colorful-tiles-patterns.jpg?s=612x612&w=0&k=20&c=Fzk5beX9I_7mSCFlovABB8qM4mypzA_RFJWW7yzZVOw=' },
        { id: 'clothing', title: 'The Djellaba', icon: <Shirt size={24} />, desc: 'Tracing the threads of the traditional Moroccan outer robe.', color: 'gold' }
      ]
    },
    { 
      id: 'casablanca', 
      name: 'Casablanca', 
      monument: 'Hassan II Mosque', 
      image: '/images/casablanca.png',
      lore: `Casablanca is Morocco's great paradox — a city that looks toward tomorrow without forgetting yesterday. Art Deco facades stand beside Andalusian archways, and the muezzin's call dissolves into Atlantic jazz. Its jewel, the Hassan II Mosque, rises from the sea itself, its minaret a lighthouse for the faithful. But beyond spectacle, "Casa" pulses with an energy that is relentlessly modern and stubbornly Moroccan: a city of hustlers, artists, dreamers, and saints.`,
      topics: [
        { id: 'modern', title: 'Art Deco Heritage', icon: <MapPin size={24} />, desc: 'The architectural blend of French and Moroccan styles.', color: 'red' }
      ]
    },
    {
      id: 'ait_benhaddou',
      name: 'Ait Benhaddou',
      monument: 'The Ksar',
      image: '/images/ait_benhaddou.png',
      lore: `Rising from the ochre plains like a mirage, the Ksar of Ait Benhaddou is a city sculpted from the desert itself. For over a thousand years, its fortified towers have sheltered Berber families on the caravan route between the Sahara and Marrakech. Gladiators bled on its stones for Ridley Scott. Dragons flew over its towers in Westeros. Yet long before Hollywood discovered it, Ait Benhaddou was already the most cinematic place in the world — a UNESCO-protected dream carved from clay and time.`,
      topics: [
        { id: 'cinema', title: 'Moroccan Hollywood', icon: <BookOpen size={24} />, desc: 'Discover the clay architecture that hosted Gladiator and Game of Thrones.', color: 'gold' }
      ]
    },
    {
      id: 'rabat',
      name: 'Rabat',
      monument: 'Hassan Tower',
      image: '/images/rabat.png',
      lore: `Rabat speaks in whispers where Marrakech shouts. The capital of Morocco carries its authority with quiet elegance — a city of tree-lined boulevards, Roman ruins, and a medina so intimate it feels like a secret. The broken minaret of the Hassan Tower stands frozen in 1195, still reaching for a heaven it never touched. Across the Bou Regreg, the ancient Chellah shelters crumbling Roman stones and nesting storks. Rabat is a meditation on time itself — a city at ease between its glorious past and its diplomatic present.`,
      topics: [
        { id: 'andalusian', title: 'Udayas Kasbah', icon: <MapPin size={24} />, desc: 'The blue and white heart of the capital with breathtaking views.', color: 'red' }
      ]
    },
    {
      id: 'chefchaouen',
      name: 'Chefchaouen',
      monument: 'The Blue Medina',
      image: '/images/chefchaouen.png',
      lore: `Nestled between the peaks of the Rif Mountains like a turquoise dream, Chefchaouen exists as if the sky decided one day to fall to earth and stay. Founded in 1471 as a fortress against Portuguese invasions, its blue-washed walls were redecorated by Jewish refugees who brought with them the colour of heaven. Today, every alley, doorway, and staircase is bathed in its famous blue — shifting from morning indigo to afternoon cobalt to twilight sapphire. Here, time does not pass. It simply flows, like a stream down the mountain.`,
      topics: [
        { id: 'nature', title: 'Rif Mountains Heritage', icon: <Music size={24} />, desc: 'Historical life in the blue pearl, surrounded by the Rif peaks.', color: 'dark' }
      ]
    }
  ];

  const currentCity = cities.find(c => c.id === selectedCity);

  if (!selectedCity) {
    return (
      <div className="page-container container animate-fade-in">
        <div className="page-header text-center">
          <h1 className="page-title">
            Forgotten <span className="gradient-text-gold">History</span>
          </h1>
          <p className="page-subtitle">Pick a city to explore its deep-rooted heritage</p>
        </div>

        <div className="monument-selection-grid">
          {cities.map((city, idx) => (
            <div 
              key={city.id} 
              className={`monument-card floating-card delay-${idx * 200}`}
              onClick={() => handleCityChange(city.id)}
            >
              <div className="monument-image-wrapper">
                <img src={city.image} alt={city.monument} className="monument-img" />
                <div className="monument-overlay">
                  <div className="monument-info">
                    <span className="city-tag">{city.name}</span>
                    <h3>{city.monument}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container container animate-fade-in-up">
      <div className="history-details-header">
        <button className="back-btn" onClick={() => { stop(); setSelectedCity(null); }}>
          <ArrowLeft size={20} /> Back to Cities
        </button>
        <div className="city-header-context">
          <h2>{currentCity.name}'s <span className="gradient-text-gold">Treasures</span></h2>
        </div>
      </div>

      {/* ── Immersive Lore Banner ── */}
      <div className="city-lore-panel animate-fade-in-up">
        <span className="lore-quote-mark">&ldquo;</span>
        <p className="city-lore-text">{currentCity.lore}</p>
        <span className="lore-quote-mark lore-quote-close">&rdquo;</span>

        {/* Narration Button */}
        <button
          className={`lore-audio-btn ${isSpeaking ? 'is-speaking' : ''}`}
          onClick={() => isSpeaking ? stop() : speak(currentCity.lore)}
          aria-label={isSpeaking ? 'Stop narration' : 'Listen to lore'}
        >
          {isSpeaking ? (
            <>
              <span className="audio-wave">
                <span/><span/><span/><span/><span/>
              </span>
              <span>Stop Narration</span>
            </>
          ) : (
            <>
              <span className="play-icon">▶</span>
              <span>Listen to Lore</span>
            </>
          )}
        </button>

        <div className="lore-divider">
          <span className="lore-ornament">✦</span>
        </div>
      </div>

      <div className="history-grid">
        {currentCity.topics.map((topic, idx) => (
          <div key={idx} className={`history-card glass-panel border-top-${topic.color} hover-lift ${topic.image ? 'has-image' : ''}`}>
            {topic.image && (
              <div className="topic-image-wrapper">
                <img src={topic.image} alt={topic.title} className="topic-img" />
              </div>
            )}
            <div className="topic-content">
              <div className={`history-icon bg-${topic.color}-subtle`}>
                {topic.icon}
              </div>
              <h2>{topic.title}</h2>
              <p>{topic.desc}</p>
              <button className="btn btn-secondary history-btn">Read Story</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Internal icon fix for missing BookOpen in imports
const BookOpen = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
);

// ── Web Speech API Narration Hook ──────────────────────────────────────────
const useLoreNarration = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  // Stop any in-progress speech
  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  // Stop on unmount
  useEffect(() => () => { window.speechSynthesis.cancel(); }, []);

  const speak = useCallback((text) => {
    // Cancel any existing speech first
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Pick the best available dramatic English voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v =>
      v.lang.startsWith('en') && /natural|premium|neural/i.test(v.name)
    ) || voices.find(v => v.lang.startsWith('en')) || voices[0];

    if (preferred) utterance.voice = preferred;

    // Dramatic narration settings
    utterance.rate   = 0.82;   // slightly slower — evocative storytelling pace
    utterance.pitch  = 0.9;    // slightly deeper — gravitas
    utterance.volume = 1;

    utterance.onstart  = () => setIsSpeaking(true);
    utterance.onend    = () => setIsSpeaking(false);
    utterance.onerror  = () => setIsSpeaking(false);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  return { isSpeaking, speak, stop };
};

export default History;
