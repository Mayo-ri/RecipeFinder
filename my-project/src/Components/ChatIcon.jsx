import React, { useState } from 'react';
import ChatBot from './ChatBot';
import rm from '../assets/rm.png'; // adjust path as needed

export default function ChatIcon() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

 return (
    <>
     
      <div className="fixed bottom-5 right-5 flex flex-col items-end z-50">
       
        <div
          onClick={() => setIsChatbotOpen(!isChatbotOpen)}
          className="w-30 h-30 cursor-pointer hover:scale-110 transition duration-200"
          title="Chat with RM"
        >
          <img
            src={rm}
            alt="Chatbot RM"
            className="w-full h-full object-contain"
          />
        </div>

        
        {!isChatbotOpen && (
          <div className="mt-2 max-w-[220px] text-sm bg-green-500 text-white px-3 py-2 rounded-xl">
            Hey! I’m your AI assistant RM
          </div>
        )}
      </div>

    
      {isChatbotOpen && (
        <div className="fixed bottom-20 right-5 w-80 h-96 text-white rounded-xl z-40 overflow-hidden border  ">
          <ChatBot/>
        </div>
      )}
    </>
  );
}