import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, Loader2, MessageSquare, Mic } from 'lucide-react';
import './ChatbotWidget.css';

// ----- Gemini API Configuration -----
const GEMINI_API_KEY = 'AIzaSyDRDC5WL7_XISwYL429AWjp0fb8GTVG7es';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are "Moroccan Guide", the friendly and knowledgeable AI assistant for Culturo. 
Culturo helps international tourists explore Morocco. It has "Voyage Recommender" and "Forgotten History" sections.
Provide short, conversational responses. Keep responses to 1-3 sentences.
Use occasional Moroccan greetings like Marhaba or Shukran.
Respond in English.`;

const ChatbotWidget = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mode, setMode] = useState(null); // 'text' | 'audio'
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Chat History (formatted for Gemini: { role: 'user' | 'model', parts: [{ text: string }] })
  const [conversationHistory, setConversationHistory] = useState([]);
  const [displayMessages, setDisplayMessages] = useState([
    { id: 1, text: "Marhaba! 🌙 I'm your Moroccan Guide. How would you like to chat today?", sender: 'bot' }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        handleSendMessage(transcript);
      };

      recognitionRef.current.onend = () => setIsListening(false);
      recognitionRef.current.onerror = () => setIsListening(false);
    }
  }, []);

  const speak = (text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const sendToGemini = async (history) => {
    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: history,
        system_instruction: {
          parts: [{ text: SYSTEM_PROMPT }]
        },
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 256,
        }
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Gemini API Error');
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text.trim();
  };

  const handleSendMessage = async (text) => {
    if (!text.trim() || isLoading) return;
    
    setIsLoading(true);
    // Add to display
    setDisplayMessages(prev => [...prev, { id: Date.now(), text, sender: 'user' }]);
    
    // Format for Gemini
    const newHistoryItem = { role: 'user', parts: [{ text }] };
    const updatedHistory = [...conversationHistory, newHistoryItem];

    try {
      const botReply = await sendToGemini(updatedHistory);
      
      // Update history with bot response
      setConversationHistory([...updatedHistory, { role: 'model', parts: [{ text: botReply }] }]);
      
      // Update display
      setDisplayMessages(prev => [...prev, { id: Date.now() + 1, text: botReply, sender: 'bot' }]);
      
      if (mode === 'audio') {
        speak(botReply);
      }
    } catch (error) {
      console.error('Gemini error:', error);
      setDisplayMessages(prev => [...prev, { id: Date.now() + 1, text: "I'm sorry, I'm having trouble connecting to my knowledge base. Please try again later. 🙏", sender: 'bot' }]);
    } finally {
      setIsLoading(false);
      setInputValue('');
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isLoading) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const toggleMainFab = () => {
    if (mode) {
      setMode(null);
      setIsMenuOpen(false);
      window.speechSynthesis.cancel();
    } else {
      setIsMenuOpen(!isMenuOpen);
    }
  };

  const selectMode = (m) => {
    setMode(m);
    setIsMenuOpen(false);
    if (m === 'audio') {
      setTimeout(() => startListening(), 500);
    }
  };

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [displayMessages]);

  return (
    <div className="chatbot-wrapper">
      
      <div className={`mode-selection-menu ${isMenuOpen ? 'open' : ''}`}>
        <button className="mode-btn audio-mode-btn" onClick={() => selectMode('audio')} title="Voice Chat">
          <Mic size={24} />
        </button>
        <button className="mode-btn text-mode-btn" onClick={() => selectMode('text')} title="Text Chat">
          <MessageSquare size={24} />
        </button>
      </div>

      {mode === 'text' && (
        <div className="chat-window glass-panel animate-fade-in-up">
           <div className="chat-header">
            <div className="chat-header-info">
              <Bot size={22} color="white" />
              <div>
                <h4>Moroccan Guide</h4>
                <span className="online-status">Gemini AI</span>
              </div>
            </div>
            <button className="chat-close-btn" onClick={() => setMode(null)}>
              <X size={20} />
            </button>
          </div>
          <div className="chat-messages">
            {displayMessages.map((msg) => (
              <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
                <p>{msg.text}</p>
              </div>
            ))}
            {isLoading && (
              <div className="chat-bubble bot typing-indicator">
                <Loader2 size={16} className="spin-icon" />
                <span>Thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <form className="chat-input-area" onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}>
            <input 
              value={inputValue} 
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              disabled={isLoading}
            />
            <button type="submit" className="chat-send-btn" disabled={isLoading || !inputValue.trim()}>
              {isLoading ? <Loader2 className="spin-icon" /> : <Send size={18} />}
            </button>
          </form>
        </div>
      )}

      {mode === 'audio' && (
        <div className="audio-mode-overlay animate-fade-in">
          <div 
            className="audio-visualizer-container clickable" 
            onClick={() => !isLoading && !isListening && startListening()}
          >
            <div className={`wave-circle ${isListening ? 'active' : ''}`}></div>
            <div className={`wave-circle delay-1 ${isListening ? 'active' : ''}`}></div>
            <div className={`wave-circle delay-2 ${isListening ? 'active' : ''}`}></div>
            <div className="audio-status-icon">
              {isLoading ? <Loader2 className="spin-icon text-gold" size={40} /> : <Mic size={40} className={isListening ? 'text-red' : 'text-grey'} />}
            </div>
          </div>
          <p className="audio-hint-text">
            {isLoading ? "Thinking..." : isListening ? "Listening..." : "Tap center to talk"}
          </p>
          <button className="stop-audio-btn" onClick={() => setMode(null)}>
            <X size={20} /> Close Audio
          </button>
        </div>
      )}

      <div className="chatbot-fab-container">
        <button 
          className={`chatbot-fab ${mode || isMenuOpen ? 'active' : ''}`}
          onClick={toggleMainFab}
        >
          {mode || isMenuOpen ? (
            <X size={28} color="white" />
          ) : (
            <div className="robot-with-hat">
              <div className="tarbouch-icon">
                <div className="tarbouch-wrapper">
                  <div className="tassel"></div>
                  <div className="hat-body"></div>
                </div>
              </div>
              <Bot size={34} color="white" />
            </div>
          )}
        </button>
      </div>

    </div>
  );
};

export default ChatbotWidget;
