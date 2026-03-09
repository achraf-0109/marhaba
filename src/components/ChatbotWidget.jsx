import React, { useState } from 'react';
import { Send, X, Bot } from 'lucide-react';
import './ChatbotWidget.css';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Marhaba! I'm your Moroccan guide. How can I help you explore the Kingdom today?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const newUserMsg = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');

    // Mock bot response after a short delay
    setTimeout(() => {
      const mockResponse = { 
        id: Date.now() + 1, 
        text: "That sounds wonderful! I can certainly help you with that. Morocco has so much to offer.", 
        sender: 'bot' 
      };
      setMessages(prev => [...prev, mockResponse]);
    }, 1000);
  };

  return (
    <div className="chatbot-wrapper">
      
      {/* The Chat Window */}
      {isOpen && (
        <div className="chat-window glass-panel animate-fade-in-up">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="tarbouch-avatar-small">
                 <div className="tarbouch-top">
                   <div className="tarbouch-tassel"></div>
                 </div>
                 <div className="tarbouch-base"></div>
                 <Bot size={22} color="var(--color-obsidian)" className="mt-1" strokeWidth={1.5} />
              </div>
              <div>
                <h4>Moroccan Guide</h4>
                <span className="online-status">Online</span>
              </div>
            </div>
            <button className="chat-close-btn" onClick={toggleChat}>
              <X size={20} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          <form className="chat-input-area" onSubmit={handleSendMessage}>
            <input 
              type="text" 
              placeholder="Ask about Morocco..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="chat-send-btn" disabled={!inputValue.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* The Floating Tarbouch Button */}
      <div className="chatbot-fab-container group">
        
        {/* Hover Tooltip */}
        <div className="fab-tooltip">
          Ready to help you explore Morocco!
        </div>

        <button 
          className={`chatbot-fab ${isOpen ? 'active' : ''}`}
          onClick={toggleChat}
          aria-label="Open Chat"
        >
          {isOpen ? (
            <X size={28} color="white" />
          ) : (
            <div className="robot-with-hat">
              <div className="tarbouch-icon">
                <div className="tarbouch-wrapper">
                  <div className="tassel"></div>
                  <div className="hat-body"></div>
                </div>
              </div>
              <Bot size={34} color="white" strokeWidth={1.5} />
            </div>
          )}
        </button>
      </div>

    </div>
  );
};

export default ChatbotWidget;
