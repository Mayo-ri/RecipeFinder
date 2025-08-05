import React, { useState, useRef, useEffect } from 'react';
import { chatFlow } from './chatFlow';

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [currentState, setCurrentState] = useState('start');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleOption = (option) => {
  const userMessage = { sender: 'user', text: option };
  const nextState = chatFlow[currentState]?.next?.[option];

  if (!nextState || !chatFlow[nextState]) {
    const fallbackMessage = {
      sender: 'bot',
      text: "I’m not sure how to respond.",
      options: [],
    };
    setMessages((prev) => [...prev, userMessage, fallbackMessage]);
    return;
  }

  const botText = chatFlow[nextState].text;
  const botOptions = chatFlow[nextState].options || [];

  const botMessage = {
    sender: 'bot',
    text: botText,
    options: botOptions,
  };

  setMessages((prev) => [...prev, userMessage, botMessage]);
  setCurrentState(nextState);
};


  useEffect(() => {
    const firstBot = chatFlow['start'];
    setMessages([
      {
        sender: 'bot',
        text: firstBot.text,
        options: firstBot.options || [],
      },
    ]);
  }, []);

  return (
    <div className="fixed right-0 bottom-0 w-[90vw] sm:w-[400px] h-[500px] z-50 rounded-l-2xl flex flex-col">
      <div className="w-full h-full bg-white shadow-2xl text-green-900 rounded-2xl p-4 sm:p-6 flex flex-col border border-green-200">
        <div className="text-lg font-semibold mb-2 tracking-wide">💬 Smart Assistant</div>

        <div className="overflow-auto flex-1 space-y-4 pr-1 custom-scroll scroll-smooth">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col animate-fade-in ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl text-sm transition-all duration-300 ${
                  msg.sender === 'user'
                    ? 'bg-green-600 text-white'
                    : 'bg-green-100 text-green-900'
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === 'bot' && msg.options?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {msg.options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleOption(option)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs transition"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={bottomRef}></div>
        </div>
      </div>
    </div>
  );
}
