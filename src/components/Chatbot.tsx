import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

type Page = 
  | 'home' 
  | 'services/tourist-visa-extension' 
  | 'apply' 
  | 'track' 
  | 'knowledge' 
  | 'tools' 
  | 'about' 
  | 'contact' 
  | 'privacy' 
  | 'terms' 
  | 'refund' 
  | 'disclaimer' 
  | 'admin';

interface ChatbotProps {
  currentPage: Page;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const Chatbot = ({ currentPage }: ChatbotProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [hasGreeted, setHasGreeted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Context-aware greeting
  useEffect(() => {
    if (isOpen && !hasGreeted) {
      let greeting = '';
      if (currentPage === 'home') {
        greeting = "Hi there! When does your visa expire? I can help you check eligibility and guide you through the extension process.";
      } else if (currentPage === 'services/tourist-visa-extension') {
        greeting = "Want to check if you're eligible for a visa extension? I can help assess your situation.";
      } else if (currentPage === 'knowledge') {
        greeting = "Have questions about visa extensions? I'm here to help. Or would you like us to handle your application?";
      } else {
        greeting = "Hello! I'm your AI Visa Assistant. How can I help you today?";
      }
      
      setTimeout(() => {
        addMessage(greeting, 'bot');
        setHasGreeted(true);
      }, 500);
    }
  }, [isOpen, hasGreeted, currentPage]);

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const generateResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes('expire') || lowerMsg.includes('expiry') || lowerMsg.includes('date')) {
      return "It's important to apply before your visa expires to avoid overstay penalties. The fine is 500 THB per day for overstaying. Would you like to start your application now?";
    }
    
    if (lowerMsg.includes('price') || lowerMsg.includes('cost') || lowerMsg.includes('fee')) {
      return "Our Standard service is THB 4,500 (7–10 business days) and Express is THB 6,900 (3–5 business days). Both include document check, appointment booking, and full support.";
    }
    
    if (lowerMsg.includes('document') || lowerMsg.includes('need') || lowerMsg.includes('require')) {
      return "You'll need: 1) Passport with valid visa, 2) TM.7 form, 3) Passport photo, 4) Proof of address. We guide you through each step when you apply.";
    }
    
    if (lowerMsg.includes('overstay') || lowerMsg.includes('fine') || lowerMsg.includes('penalty')) {
      return "Overstay fines are 500 THB per day. It's best to apply for an extension before your visa expires. We can help you avoid this—would you like to check your eligibility?";
    }
    
    if (lowerMsg.includes('time') || lowerMsg.includes('long') || lowerMsg.includes('duration')) {
      return "Standard processing takes 7–10 business days. Express service is 3–5 business days. We recommend starting early to avoid any last-minute issues.";
    }
    
    if (lowerMsg.includes('apply') || lowerMsg.includes('start') || lowerMsg.includes('begin')) {
      return "Great! You can apply through our secure online form. It takes just a few minutes. Click 'Apply Now' on our website to get started with a 50% deposit.";
    }
    
    if (lowerMsg.includes('contact') || lowerMsg.includes('support') || lowerMsg.includes('help')) {
      return "You can reach us via WhatsApp, LINE, or email at hello@staysure.co. Our team is available Mon–Fri, 9AM–6PM ICT.";
    }
    
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
      return "Hello! I'm here to help with your Thailand visa extension questions. When does your current visa expire?";
    }
    
    return "For accurate assistance with your specific situation, please contact our support team directly via WhatsApp or email at hello@staysure.co. We're here to help!";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    addMessage(inputValue, 'user');
    const response = generateResponse(inputValue);
    
    setTimeout(() => {
      addMessage(response, 'bot');
    }, 800);
    
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
          isOpen
            ? 'bg-[#111111] text-white rotate-90'
            : 'bg-[#D7FF3B] text-[#111111] hover:scale-110'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] card-premium overflow-hidden transition-all duration-300 ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-[#111111] text-white p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#D7FF3B] flex items-center justify-center">
            <Bot className="w-5 h-5 text-[#111111]" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">AI Visa Assistant</h3>
            <p className="text-xs text-[#6D6D6D]">StaySure Thailand</p>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[320px] overflow-y-auto p-4 bg-[#F6F7F6]">
          {messages.length === 0 && (
            <div className="text-center text-[#6D6D6D] text-sm py-8">
              <Bot className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>How can I help you today?</p>
            </div>
          )}
          
          {messages.map((message) => (
            <div
              key={message.id}
              className={`mb-4 flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  message.sender === 'user'
                    ? 'bg-[#D7FF3B] text-[#111111] rounded-br-md'
                    : 'bg-white text-[#111111] rounded-bl-md shadow-sm'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-[rgba(17,17,17,0.06)]">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2.5 bg-[#F6F7F6] rounded-full text-sm outline-none focus:ring-2 focus:ring-[#D7FF3B] transition-all"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="w-10 h-10 rounded-full bg-[#D7FF3B] flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
              aria-label="Send message"
            >
              <Send className="w-4 h-4 text-[#111111]" />
            </button>
          </div>
          <p className="text-[10px] text-[#6D6D6D] text-center mt-2">
            AI Assistant • For accurate info, contact support
          </p>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
