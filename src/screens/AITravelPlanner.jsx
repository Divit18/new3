import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import { Icon } from '../components/Icons';
import './AITravelPlanner.css';

export default function AITravelPlanner() {
  const { navigate } = useApp();
  const [messages, setMessages] = useState([
    { id: 1, type: 'ai', text: 'Hi! I\'m your personal AI travel concierge. Where would you like to go, or what kind of trip are you dreaming of?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const endOfMessagesRef = useRef(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (overrideText = null) => {
    const textToSend = overrideText || input;
    if (!textToSend.trim()) return;
    
    const userMsg = { id: Date.now(), type: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!overrideText) setInput('');
    setIsTyping(true);
    
    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      
      const aiResponse = { 
        id: Date.now() + 1, 
        type: 'ai', 
        text: 'That sounds amazing! I can plan a 7-day itinerary to Japan including flights, hotels, and bullet train passes. Shall I build a draft itinerary for you?',
        action: 'Build Itinerary'
      };
      
      setMessages(prev => [...prev, aiResponse]);
    }, 1500);
  };

  return (
    <div className="ai-planner page">
      <TopBar title="AI Concierge" />
      
      <main className="planner-content">
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={msg.id} className={`message-wrapper ${msg.type} stagger-${(index % 3) + 1} animate-fade-in-up`}>
              {msg.type === 'ai' && (
                <div className="ai-avatar">
                  <Icon name="stars" size={16} color="white" />
                </div>
              )}
              
              <div className="message-content">
                <div className={`message-bubble ${msg.type}`}>
                  <p>{msg.text}</p>
                </div>
                
                {msg.action && (
                  <button className="msg-action-btn press mt-2" onClick={() => alert('Generating itinerary...')}>
                    <Icon name="document" size={16} color="var(--color-primary)" />
                    {msg.action}
                  </button>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="message-wrapper ai animate-fade-in">
              <div className="ai-avatar">
                <Icon name="stars" size={16} color="white" />
              </div>
              <div className="typing-indicator">
                <div className="dot" />
                <div className="dot" />
                <div className="dot" />
              </div>
            </div>
          )}
          
          <div ref={endOfMessagesRef} />
        </div>
      </main>
      
      <div className="chat-input-area glass-heavy">
        <div className="suggestions-scroll hide-scrollbar">
          <button className="suggestion-chip" onClick={() => handleSend('Romantic getaway')}>Romantic getaway</button>
          <button className="suggestion-chip" onClick={() => handleSend('Weekend in Europe')}>Weekend in Europe</button>
          <button className="suggestion-chip" onClick={() => handleSend('Budget ski trip')}>Budget ski trip</button>
        </div>
        
        <div className="input-box">
          <button className="attach-btn">
            <Icon name="plus" size={24} color="var(--text-tertiary)" />
          </button>
          
          <input 
            type="text" 
            placeholder="Ask me anything..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          
          <button 
            className={`send-btn press ${input.trim() ? 'active' : ''}`}
            onClick={handleSend}
          >
            <Icon name="arrow-right" size={20} color="white" />
          </button>
        </div>
      </div>
    </div>
  );
}
