'use client';
import React, { useState, useEffect, useRef } from 'react';
import { sendMessageAction } from '../app/actions';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: "Hey! I'm the AI assistant. Ask me about Ahmad's skills or projects." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    // Optimistically update UI
    const newMessages = [...messages, { role: 'user' as const, text: userMsg }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Call Server Action
      const historyForServer = messages; // Current messages before the new one

      const response = await sendMessageAction(historyForServer, userMsg);

      if (response.error) {
        setMessages(prev => [...prev, { role: 'model', text: response.error || "Error occurred." }]);
      } else {
        setMessages(prev => [...prev, { role: 'model', text: response.text || "No response." }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Error: System Malfunction." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      <div className="pointer-events-auto">
        {/* Chat Window */}
        {isOpen && (
          <div className="mb-4 w-[calc(100vw-3rem)] md:w-96 bg-white border-4 border-black shadow-neo-xl flex flex-col overflow-hidden animate-fade-in-up origin-bottom-right rounded-lg" style={{ height: '500px', maxHeight: '70vh' }}>
            {/* Header */}
            <div className="bg-neo-yellow border-b-4 border-black p-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full border border-black"></div>
                <h3 className="font-bold font-mono text-sm uppercase">AI_Chat_Bot.exe</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-black font-bold hover:bg-black hover:text-white px-2 transition-colors border-2 border-transparent hover:border-white rounded-md"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neo-bg">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 font-mono text-xs md:text-sm border-2 border-black rounded-lg shadow-neo-sm ${m.role === 'user' ? 'bg-neo-blue text-black' : 'bg-white text-black'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white text-black p-3 font-mono text-xs border-2 border-black rounded-lg shadow-neo-sm animate-pulse">
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="border-t-4 border-black p-2 bg-white flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 border-2 border-black p-2 font-mono text-sm focus:outline-none focus:bg-gray-100 rounded-md"
              />
              <button type="submit" disabled={isLoading} className="bg-black text-white px-4 font-bold font-mono text-sm border-2 border-black rounded-md hover:bg-neo-green hover:text-black transition-all">
                &gt;
              </button>
            </form>
          </div>
        )}

        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-neo-pink text-black w-16 h-16 border-4 border-black shadow-neo-lg flex items-center justify-center hover:-translate-y-1 hover:shadow-neo-xl transition-all group ml-auto rounded-full overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
          {isOpen ? (
            <span className="font-display font-black text-3xl">_</span>
          ) : (
            <span className="font-display font-black text-xl group-hover:animate-bounce-subtle">AI?</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default ChatWidget;