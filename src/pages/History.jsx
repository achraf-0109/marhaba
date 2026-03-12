import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Music, Coffee, Shirt, ArrowLeft, MapPin } from 'lucide-react';
import './History.css';

const History = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [expandedTopic, setExpandedTopic] = useState(null);
  const { isSpeaking, speak, stop } = useLoreNarration();
  const { speakingId, storySpeak, storyStop } = useStoryNarration();

  // Stop all narration on city change
  const handleCityChange = (id) => { stop(); storyStop(); setSelectedCity(id); setExpandedTopic(null); };

  const cities = [
    { 
      id: 'marrakech', 
      name: 'Marrakech', 
      monument: 'Koutoubia Mosque', 
      image: '/images/marrakech.png',
      lore: `In the heart of the Maghreb, where the Atlas Mountains bow to the plains, Marrakech rises like a fever dream. Called الحمراء — "The Red City" — its earthen walls flush crimson at dusk, burning with the memory of Berber sultans. Here, the air is loud with history: the chants of Gnawa healers, the hammers of copper artisans, the seductive perfume of orange blossom and spice drifting from the souks. Marrakech does not simply exist; it breathes, ancient and electric at once.`,
      topics: [
        {
          id: 'music', title: 'Gnawa Music', icon: <Music size={24} />, color: 'red',
          desc: 'Spiritual healing music tracing back to sub-Saharan Africa.',
          image: "https://seeafricatoday.com/wp-content/uploads/2019/05/gnaoua_orig-1024x682.jpg",
          voice: { rate: 0.78, pitch: 1.05, label: 'Spiritual Narrator' },
          story: {
            headline: 'The Sound That Crossed the Sahara',
            body: `Long before Marrakech had its famous souks, it had its Gnawa. These were men and women dragged from the kingdoms of sub-Saharan Africa — present-day Mali, Senegal, Guinea — enslaved and transported across the desert. Their suffering became music.\n\nThe Gnawa guembri, a three-stringed bass lute carved from camel skin, produces a sound unlike any other — a low, hypnotic pulse that the practitioners believe opens a channel to Mluk, powerful spirits that govern health, madness, and fate. The rituals, called Lilas, last all night. Specific colours, incense, and rhythms are assigned to specific spirits, each requiring appeasement.\n\nWhat makes the Gnawa remarkable is survival. They were forbidden from practicing their faith, yet they encoded it into music. What colonisers heard as mere drumming was actually a living library of West African spiritual theology — transmitted through melody, preserved in trance.\n\nToday, the Gnawa World Music Festival in Essaouira draws 500,000 people. Jazz legends have jammed with Gnawa masters. But in the dusty square of Djemaa El-Fna at midnight, when the guembri drops its lowest note and the krakebs clash like iron bells, you are hearing something that was never supposed to survive: the voice of the enslaved, refusing to be silenced.`
          }
        },
        {
          id: 'food', title: 'The Art of Tagine', icon: <Coffee size={24} />, color: 'gold', image: '/images/moroccan_food.jpg',
          desc: 'A historical vessel of slow-cooked Moroccan heritage.',
          voice: { rate: 0.88, pitch: 0.95, label: 'Warm Storyteller' },
          story: {
            headline: 'The Clay Pot That Defied Empires',
            body: `The tagine is not just a dish. It is a philosophy of patience in clay form.\n\nIts conical shape is no accident. The lid, shaped like a witch's hat, creates an internal weather system — steam rises, condenses near the tip, and cascades back down onto the food. This ancient design allowed nomadic Berber families, crossing the High Atlas with little fuel, to cook entire meals using a handful of charcoal. Moisture was precious. The tagine wasted nothing.\n\nThe word "tagine" itself comes from the ancient Greek "teganon" (τήγανον), a flat pan — evidence of how Mediterranean trade routes reached Morocco long before historians conventionally date them. The Romans at Volubilis, the ruins north of Fes, would have eaten something cooked similarly.\n\nFew know that the spice blend ras el hanout — the soul of many tagines — can contain up to 80 different ingredients. Its secret formulas were once jealously guarded by spice guild masters in the Fes medina. Customers would buy a blend without ever being told what was in it. The knowledge was the currency.\n\nEach region has its signature tagine. Marrakech's version uses preserved lemon and olives, a technique inherited from Andalusian exiles expelled from Spain in 1492, who came to Morocco carrying little but their recipes and their grief.`
          }
        }
      ]
    },
    { 
      id: 'fes', 
      name: 'Fes', 
      monument: 'Bab Boujloud', 
      image: '/images/fes.png',
      lore: `Before time learned to write, Fes was already ancient. Founded in 789 AD by Idris I, this labyrinthine city is perhaps the most perfectly preserved medieval Islamic metropolis on Earth. Walk its 9,000 winding alleys and you traverse centuries: the hum of scholars at al-Qarawiyyin, the oldest university in the world; the shimmering geometry of Bab Boujloud at dawn; the rising scent of earth and leather from the tanneries unchanged since the eleventh century. Fes is not a destination — it is a revelation.`,
      topics: [
        {
          id: 'crafts', title: 'Zellij Art', icon: <BookOpen size={24} />, color: 'dark',
          image: 'https://media.istockphoto.com/id/1767450382/photo/moroccan-traditional-colorful-concrete-tiles-called-zellij-abstract-colorful-tiles-patterns.jpg?s=612x612&w=0&k=20&c=Fzk5beX9I_7mSCFlovABB8qM4mypzA_RFJWW7yzZVOw=',
          desc: 'The mathematical precision of Moroccan mosaic tilework.',
          voice: { rate: 0.80, pitch: 0.85, label: 'Ancient Scholar' },
          story: {
            headline: 'Geometry as Prayer',
            body: `A zellij master in Fes does not use a ruler. He does not use a computer. He works with a chisel, a hammer, and knowledge passed from father to son across fifteen generations — knowledge so precise it reproduces Islamic geometric patterns accurate to fractions of a millimetre.\n\nThe word "zellij" comes from the Arabic for "polished stone." The craft arrived in Morocco from Andalusia, brought by Muslim artisans expelled from Spain. What they created was not mere decoration. Islamic geometric art was a meditation on infinity — on the idea that God's order can be glimpsed in the perfect repetition of interlocking stars, pentagons, and hexagons.\n\nHere is what almost no one knows: the mathematical principles underlying zellij — quasiperiodic tiling, patterns that never repeat yet never break — were formally described by Western mathematicans only in the 1970s (Penrose tiling). But Moroccan craftsmen had been producing these exact patterns since the thirteenth century. They solved a problem in practice that mathematics only later solved in theory.\n\nIn the Fes medina, the last traditional zellij workshops are shrinking. Young men leave for Casablanca and Europe. The masters who remain are in their seventies and eighties. When they are gone, a mathematics humanity once knew in clay and hammer may be lost to memory.`
          }
        },
        {
          id: 'clothing', title: 'The Djellaba', icon: <Shirt size={24} />, color: 'gold',
          desc: 'Tracing the threads of the traditional Moroccan outer robe.',
          voice: { rate: 0.84, pitch: 0.92, label: 'Cultural Guide' },
          story: {
            headline: 'A Robe That Carried a Revolution',
            body: `The djellaba is everywhere in Morocco — in cities, in countryside, in palaces and alleyways. Its hooded silhouette is unmistakable. Yet its origins hold a story most Moroccans themselves do not know.\n\nThe word likely derives from the Berber "iziri", meaning a long outer garment. But the djellaba as it is known today — long, hooded, often striped in the style of the Middle Atlas — bears the direct influence of the Andalusian refugees of 1492. These Moorish craftsmen brought with them the woolworking techniques of Granada and the geometric textile traditions of the taifa kingdoms of southern Spain.\n\nFor centuries, the colour of a man's djellaba communicated volumes. In the imperial courts, only those of royal lineage could wear certain shades of green. White djellabas were worn by scholars. The rough, undyed djellabas of the mountain Berbers were as different from Fes court dress as a peasant's smock from a Versailles court coat.\n\nDuring the French Protectorate (1912–1956), the djellaba became a quiet, defiant symbol. Wearing it in public — when French administrators promoted European dress — was a political act. Through the djellaba, Moroccans wore their identity on their bodies. The robe endured. The Protectorate did not.`
          }
        }
      ]
    },
    { 
      id: 'casablanca', 
      name: 'Casablanca', 
      monument: 'Hassan II Mosque', 
      image: '/images/casablanca.png',
      lore: `Casablanca is Morocco's great paradox — a city that looks toward tomorrow without forgetting yesterday. Art Deco facades stand beside Andalusian archways, and the muezzin's call dissolves into Atlantic jazz. Its jewel, the Hassan II Mosque, rises from the sea itself, its minaret a lighthouse for the faithful. But beyond spectacle, "Casa" pulses with an energy that is relentlessly modern and stubbornly Moroccan: a city of hustlers, artists, dreamers, and saints.`,
      topics: [
        {
          id: 'modern', title: 'Art Deco Heritage', icon: <MapPin size={24} />, color: 'red',
          desc: 'The architectural blend of French and Moroccan styles.',
          voice: { rate: 0.91, pitch: 0.88, label: 'Historian' },
          story: {
            headline: 'The City They Built Over a Village',
            body: `Before 1907, Casablanca — then called Anfa — was a modest port of 25,000 people. When French troops landed that year following the killing of European workers, they found a town of whitewashed houses, a few souks, and an ancient kasbah.\n\nWhat followed was one of the most dramatic urban expansions in colonial history. French city planner Henri Prost drew up an entirely new metropolis, designed to be modern, efficient, and — crucially — European in everything except name. The grand boulevards, the municipal theatre, the ornate post office: all Art Deco, all built in the 1930s in a style that was simultaneously Parisian and Moroccan.\n\nBut the French had a problem. They could not simply ignore the aesthetics of a Muslim country. Their solution became known as Mauresque architecture — a hybrid style that placed Moroccan geometric screens, horseshoe arches, and zellige tile detailing onto Art Deco-period concrete structures. The result was a city that looked Moroccan at street level and Parisian from a distance.\n\nThe most hidden history: beneath several Casablanca boulevards, intact Roman ruins lie unexcavated. The ancient city of Sala — mentioned by Ptolemy — extended this far. When construction workers dug the foundations of some of the city's most glittering towers, they found Roman-era coin hoards and ceramic amphorae. Most were quietly catalogued and covered over. The city of the future was built, as so many are, on the forgotten bones of the past.`
          }
        }
      ]
    },
    {
      id: 'ait_benhaddou',
      name: 'Ait Benhaddou',
      monument: 'The Ksar',
      image: '/images/ait_benhaddou.png',
      lore: `Rising from the ochre plains like a mirage, the Ksar of Ait Benhaddou is a city sculpted from the desert itself. For over a thousand years, its fortified towers have sheltered Berber families on the caravan route between the Sahara and Marrakech. Gladiators bled on its stones for Ridley Scott. Dragons flew over its towers in Westeros. Yet long before Hollywood discovered it, Ait Benhaddou was already the most cinematic place in the world — a UNESCO-protected dream carved from clay and time.`,
      topics: [
        {
          id: 'cinema', title: 'Moroccan Hollywood', icon: <BookOpen size={24} />, color: 'gold',
          desc: 'Discover the clay architecture that hosted Gladiator and Game of Thrones.',
          voice: { rate: 0.93, pitch: 1.0, label: 'Epic Narrator' },
          story: {
            headline: 'The Extras Who Became Legends',
            body: `The kasbah of Ait Benhaddou has more film credits than most actors. Orson Welles shot here in 1952. David Lean filmed Lawrence of Arabia nearby in 1962. Ridley Scott came for Gladiator (2000), and the showrunners of Game of Thrones returned so many times they had their own standing relationships with local families.\n\nBut what is almost never told is the story of the local people who became the film industry's secret backbone. The Benhaddou villagers — Amazigh (Berber) families who had never left the region — became skilled extras, prop builders, costume consultants, and logistics experts over three generations. By the 2010s, some families had worked on over forty international productions.\n\nThe earthen towers of the ksar are not merely beautiful — they are structurally extraordinary. Built from pisé (rammed earth) mixed with straw, palm wood, and river clay from the Ounila valley, they have survived floods, heat, and centuries without nails, without concrete, without any material imported from beyond a 20-kilometre radius. Their thermal mass means the interior temperature stays 15°C cooler than outside in summer. Desert air conditioning, perfected a millennium ago.\n\nMost tourists see a set. What they are actually standing in is one of the last inhabited ksur in Morocco — a living community that chooses, defiantly, to maintain a form of architecture the rest of the world came to admire only after the movies showed them it existed.`
          }
        }
      ]
    },
    {
      id: 'rabat',
      name: 'Rabat',
      monument: 'Hassan Tower',
      image: '/images/rabat.png',
      lore: `Rabat speaks in whispers where Marrakech shouts. The capital of Morocco carries its authority with quiet elegance — a city of tree-lined boulevards, Roman ruins, and a medina so intimate it feels like a secret. The broken minaret of the Hassan Tower stands frozen in 1195, still reaching for a heaven it never touched. Across the Bou Regreg, the ancient Chellah shelters crumbling Roman stones and nesting storks. Rabat is a meditation on time itself — a city at ease between its glorious past and its diplomatic present.`,
      topics: [
        {
          id: 'andalusian', title: 'Udayas Kasbah', icon: <MapPin size={24} />, color: 'red',
          desc: 'The blue and white heart of the capital with breathtaking views.',
          voice: { rate: 0.76, pitch: 0.82, label: 'Deep Chronicle' },
          story: {
            headline: 'The Refugees Who Built a Paradise',
            body: `In 1609, King Philip III of Spain signed the Decree of Expulsion. Within five years, over 300,000 Muslims who had converted to Christianity under duress — the Moriscos — were expelled from Spain. They came to Morocco in waves, traumatised, dispossessed, and speaking Spanish as fluently as Arabic.\n\nThey settled in Rabat. And they built the Udayas Kasbah.\n\nThe blue-and-white medina within the kasbah is often compared to Santorini or the Greek islands. But it predates those tourist destinations as a recognisable aesthetic. The Andalusian exiles brought with them the architectural memories of Granada — the geometric gardens of the Alhambra, the blue-tiled fountains, the whitewashed courtyards with bougainvillaea. They recreated what they had lost, on a bluff above the Atlantic, in a country they arrived in as refugees.\n\nFor decades after their arrival, the Moriscos of Rabat ran a corsair republic — the Bou Regreg Republic (1627-1641) — entirely independent of the Moroccan sultanate. Their pirate ships attacked Spanish and Portuguese merchant vessels; some historians argue this was not mere criminality but organised vengeance, conducted against the very nation that had expelled them.\n\nThe Udayas Kasbah today is the most beautiful neighbourhood in Rabat. Few visitors know they are walking through an architectural act of mourning — a rebuilt Andalusia, built by people who never stopped missing home.`
          }
        }
      ]
    },
    {
      id: 'chefchaouen',
      name: 'Chefchaouen',
      monument: 'The Blue Medina',
      image: '/images/chefchaouen.png',
      lore: `Nestled between the peaks of the Rif Mountains like a turquoise dream, Chefchaouen exists as if the sky decided one day to fall to earth and stay. Founded in 1471 as a fortress against Portuguese invasions, its blue-washed walls were redecorated by Jewish refugees who brought with them the colour of heaven. Today, every alley, doorway, and staircase is bathed in its famous blue — shifting from morning indigo to afternoon cobalt to twilight sapphire. Here, time does not pass. It simply flows, like a stream down the mountain.`,
      topics: [
        {
          id: 'nature', title: 'Rif Mountains Heritage', icon: <Music size={24} />, color: 'dark',
          desc: 'Historical life in the blue pearl, surrounded by the Rif peaks.',
          voice: { rate: 0.82, pitch: 1.08, label: 'Mountain Spirit' },
          story: {
            headline: 'Why the City Is Blue — The Secret History',
            body: `Ask anyone in Chefchaouen why its walls are blue and you will receive several answers. The Moroccan answer: to repel mosquitoes. The spiritual answer: to represent the sky and heaven, reminding the faithful to elevate their thoughts. The practical answer: the local limestone takes the shade particularly well.\n\nAll of these answers are true. But none is the origin story.\n\nThe blue of Chefchaouen was introduced in the 1930s by the city's Jewish community — specifically the wave of Jewish refugees who fled Spain alongside Muslim Moors in 1492. In Jewish mystical tradition, the colour blue (tekhelet) holds sacred significance. It represents Divinity, the heavens, and the commandment to weave a thread of blue into prayer shawls. When the Jewish quarter of Chefchaouen was expanded in the 1930s, blue paint became the communal aesthetic — a form of living prayer.\n\nBy the time most of Chefchaouen's Jewish population emigrated to Israel after 1948, the entire medina had adopted the colour. What began as a religious act of a minority community became the defining identity of an entire city.\n\nWhat is almost unknown: until 1920, no non-Muslim had entered Chefchaouen in over 400 years. The city was off-limits to outsiders. The first European to enter was a French officer in 1920. What he found was a city that had developed in complete isolation — with customs, dialect, and cuisine unlike anywhere else in Morocco, like a civilisation unto itself.`
          }
        }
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
        <button className="back-btn" onClick={() => { stop(); storyStop(); setSelectedCity(null); }}>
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
        {currentCity.topics.map((topic, idx) => {
          const isOpen = expandedTopic === topic.id;
          return (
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
                <button
                  className={`btn btn-secondary history-btn ${isOpen ? 'active-story-btn' : ''}`}
                  onClick={() => setExpandedTopic(isOpen ? null : topic.id)}
                >
                  {isOpen ? '✕ Close Story' : '📖 Read Story'}
                </button>
              </div>

              {/* ── Hidden History Panel ── */}
              <div className={`hidden-story-panel ${isOpen ? 'is-open' : ''}`}>
                <div className="hidden-story-inner">
                  <div className="story-panel-header">
                    <div className="story-secret-badge">
                      <span>🔍</span> Hidden History
                    </div>
                    {/* Per-story audio button */}
                    <button
                      className={`story-audio-btn ${speakingId === topic.id ? 'is-narrating' : ''}`}
                      onClick={() => speakingId === topic.id
                        ? storyStop()
                        : storySpeak(topic.id, topic.story?.headline + '. ' + topic.story?.body, topic.voice)
                      }
                      title={topic.voice?.label || 'Narrate'}
                    >
                      {speakingId === topic.id ? (
                        <span className="audio-wave story-wave">
                          <span/><span/><span/><span/><span/>
                        </span>
                      ) : (
                        <span className="story-play-icon">🔊</span>
                      )}
                      <span className="story-voice-label">
                        {speakingId === topic.id ? 'Stop' : (topic.voice?.label || 'Narrate')}
                      </span>
                    </button>
                  </div>
                  <h3 className="story-headline">{topic.story?.headline}</h3>
                  {topic.story?.body.split('\n\n').map((para, i) => (
                    <p key={i} className="story-paragraph">{para}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Internal icon fix for missing BookOpen in imports
const BookOpen = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
);

// ── Per-Story Narration Hook (diversified voice profiles) ──────────────────
const useStoryNarration = () => {
  const [speakingId, setSpeakingId] = useState(null);

  const storyStop = useCallback(() => {
    window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, []);

  useEffect(() => () => { window.speechSynthesis.cancel(); }, []);

  const storySpeak = useCallback((id, text, voiceProfile = {}) => {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    // Try to pick a voice appropriate to the theme
    const preferred =
      voices.find(v => v.lang.startsWith('en') && /natural|premium|neural/i.test(v.name)) ||
      voices.find(v => v.lang.startsWith('en')) ||
      voices[0];

    if (preferred) utterance.voice = preferred;

    // Apply per-topic acoustic character
    utterance.rate   = voiceProfile.rate   ?? 0.85;
    utterance.pitch  = voiceProfile.pitch  ?? 1.0;
    utterance.volume = 1;

    utterance.onstart  = () => setSpeakingId(id);
    utterance.onend    = () => setSpeakingId(null);
    utterance.onerror  = () => setSpeakingId(null);

    window.speechSynthesis.speak(utterance);
  }, []);

  return { speakingId, storySpeak, storyStop };
};

// ── Lore Narration Hook ────────────────────────────────────────────────────
const useLoreNarration = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  useEffect(() => () => { window.speechSynthesis.cancel(); }, []);

  const speak = useCallback((text) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v =>
      v.lang.startsWith('en') && /natural|premium|neural/i.test(v.name)
    ) || voices.find(v => v.lang.startsWith('en')) || voices[0];
    if (preferred) utterance.voice = preferred;
    utterance.rate   = 0.82;
    utterance.pitch  = 0.9;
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
