import React, { useEffect, useState, useRef } from 'react';
import { SendIcon, RefreshCwIcon, InfoIcon } from 'lucide-react';
interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}
export function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([{
    id: '1',
    text: "Hi there! I'm Buddy, your personal support assistant. How are you feeling today?",
    sender: 'bot',
    timestamp: new Date()
  }]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };
  const getBotResponse = (message: string): Message => {
    const lowerMessage = message.toLowerCase();
    let response = "I'm here to support you on your journey. How can I help you today?";
    if (lowerMessage.includes('craving') || lowerMessage.includes('want to smoke')) {
      response = "I understand cravings can be tough. Try taking deep breaths for 30 seconds, drinking some water, or going for a short walk. Remember why you started this journey - you're doing great!";
    } else if (lowerMessage.includes('stressed') || lowerMessage.includes('anxiety')) {
      response = "Stress can trigger cravings. Let's try a quick mindfulness exercise: close your eyes, take 5 deep breaths, and focus on something positive in your life. You've got this!";
    } else if (lowerMessage.includes('progress') || lowerMessage.includes('doing well')) {
      response = "Every step forward is progress! You should be proud of yourself. Remember, this journey has ups and downs, but you're moving in the right direction.";
    } else if (lowerMessage.includes('relapse') || lowerMessage.includes('smoked')) {
      response = "Setbacks happen and they're a normal part of the journey. Be kind to yourself - tomorrow is a new day to start fresh. What triggered this moment, and how can we prepare better next time?";
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      response = "Hello! I'm here to support you through your quit journey. How are you feeling today?";
    }
    return {
      id: Date.now().toString(),
      text: response,
      sender: 'bot',
      timestamp: new Date()
    };
  };
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  return <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto">
      <div className="bg-white rounded-t-3xl shadow-md p-4 border border-sky-100">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 flex items-center justify-center">
            <span className="text-white text-lg font-bold">B</span>
          </div>
          <div className="ml-3">
            <h2 className="font-medium text-gray-800">Buddy</h2>
            <p className="text-sm text-gray-500">Your Quit Support Assistant</p>
          </div>
          <div className="ml-auto">
            <button className="p-2 rounded-full hover:bg-sky-50 transition-colors">
              <InfoIcon size={18} className="text-gray-500" />
            </button>
            <button className="p-2 rounded-full hover:bg-sky-50 transition-colors ml-1">
              <RefreshCwIcon size={18} className="text-gray-500" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex-1 bg-gradient-to-b from-sky-50 to-emerald-50 p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map(message => <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                  <span className="text-white text-xs font-bold">B</span>
                </div>}
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${message.sender === 'user' ? 'bg-pink-100 text-gray-800 rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none shadow-sm border border-sky-100'}`}>
                <p className="mb-1">{message.text}</p>
                <p className={`text-xs ${message.sender === 'user' ? 'text-pink-700' : 'text-sky-700'} opacity-70`}>
                  {formatTime(message.timestamp)}
                </p>
              </div>
              {message.sender === 'user' && <div className="w-8 h-8 rounded-full bg-pink-100 border border-pink-200 flex items-center justify-center ml-2 flex-shrink-0 mt-1">
                  <span className="text-pink-600 text-xs font-bold">You</span>
                </div>}
            </div>)}
          {isTyping && <div className="flex justify-start">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                <span className="text-white text-xs font-bold">B</span>
              </div>
              <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-sky-100">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 rounded-full bg-sky-400 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-sky-400 animate-bounce" style={{
                animationDelay: '0.2s'
              }}></div>
                  <div className="w-2 h-2 rounded-full bg-sky-400 animate-bounce" style={{
                animationDelay: '0.4s'
              }}></div>
                </div>
              </div>
            </div>}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="bg-white rounded-b-3xl shadow-md p-4 border-t border-sky-100">
        <div className="flex items-center">
          <input type="text" value={inputMessage} onChange={e => setInputMessage(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSendMessage()} placeholder="Type your message here..." className="flex-1 bg-sky-50 border border-sky-100 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-200 text-gray-700" />
          <button onClick={handleSendMessage} className="ml-2 w-12 h-12 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full flex items-center justify-center text-white hover:shadow-md transition-all">
            <SendIcon size={18} />
          </button>
        </div>
        <div className="mt-3 flex justify-center">
          <div className="flex space-x-2">
            <button className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-sm hover:bg-emerald-100 transition-colors">
              I'm feeling a craving
            </button>
            <button className="px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-sm hover:bg-sky-100 transition-colors">
              Need motivation
            </button>
            <button className="px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-sm hover:bg-pink-100 transition-colors">
              Stress management
            </button>
          </div>
        </div>
      </div>
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          Buddy is an AI assistant designed to support your quit journey. For
          medical advice, please consult a healthcare professional.
        </p>
      </div>
    </div>;
}