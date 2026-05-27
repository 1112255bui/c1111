import React, { useState, useEffect, useRef } from 'react';
import './index.css';

const App = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: '您好！我是您的 AI 客服助理。請問有什麼我可以幫您的嗎？', sender: 'bot', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // Simulate Bot Response
    setIsTyping(true);
    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: getBotResponse(inputValue),
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (text) => {
    const input = text.toLowerCase();
    if (input.includes('你好') || input.includes('hello')) return '你好！很高興能為您服務。';
    if (input.includes('功能') || input.includes('要做什麼')) return '我可以協助您回答常見問題、提供產品資訊，或導引您至相關部門。';
    if (input.includes('價格') || input.includes('多少錢')) return '我們的服務價格依據您的需求而定，建議您可以參考官網的價格模組或與業務聯繫。';
    return '收到您的訊息了！這是一個展示用的自動回覆。在實際應用中，我會根據您的具體需求提供更精確的回答。';
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="chat-container">
      <header className="chat-header">
        <div className="bot-avatar">🤖</div>
        <div className="header-info">
          <h1>智能客服助理</h1>
          <p>在線服務中 • 回覆迅速</p>
        </div>
      </header>

      <main className="chat-history" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className="message-bubble">
              {msg.text}
            </div>
            <span className="message-time">{msg.time}</span>
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper bot">
            <div className="typing-indicator">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          </div>
        )}
      </main>

      <footer className="chat-input-area">
        <div className="input-container">
          <input
            type="text"
            placeholder="請輸入訊息..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button 
            className="send-button" 
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
          >
            傳送 <span>🚀</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
