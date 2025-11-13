
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { getChatResponse } from './services/geminiService';
import type { ChatMessage, Source } from './types';
import { useGeolocation } from './hooks/useGeolocation';
import ChatInput from './components/ChatInput';
import ChatMessageComponent from './components/ChatMessage';
import MapComponent from './components/MapComponent';
import { BotIcon, CompassIcon } from './components/Icons';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      content: "Hello! I'm GeoChat AI. I can answer questions using real-time data from Google Search and Maps. Ask me about nearby places or current events!",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mapUrl, setMapUrl] = useState<string | null>(null);
  const { location, error: geoError } = useGeolocation();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleSend = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await getChatResponse(text, location);
      
      const mapSource = response.sources?.find(s => s.type === 'maps');
      if (mapSource && mapSource.uri) {
        setMapUrl(mapSource.uri);
      }
      
      const modelMessage: ChatMessage = {
        role: 'model',
        content: response.text,
        sources: response.sources,
      };
      setMessages(prev => [...prev, modelMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      setMessages(prev => [...prev, { role: 'model', content: `Sorry, I ran into an error: ${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }
  }, [location]);

  return (
    <div className="flex flex-col md:flex-row h-screen font-sans bg-gray-900 text-gray-100">
      <div className="flex flex-col flex-1 h-full">
        <header className="flex items-center p-4 bg-gray-800 border-b border-gray-700 shadow-lg">
          <BotIcon className="w-8 h-8 mr-3 text-cyan-400" />
          <h1 className="text-2xl font-bold tracking-wider">GeoChat AI</h1>
        </header>
        
        {geoError && (
          <div className="p-2 text-center bg-yellow-600 text-white text-sm">
            Could not get your location: {geoError}. Map features will be less accurate.
          </div>
        )}

        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg, index) => (
            <ChatMessageComponent key={index} message={msg} />
          ))}
          {isLoading && (
             <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                <BotIcon className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.15s]"></div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.3s]"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>
        
        <footer className="p-4 bg-gray-800 border-t border-gray-700">
          <ChatInput onSend={handleSend} isLoading={isLoading} />
        </footer>
      </div>

      <aside className="w-full md:w-1/3 lg:w-2/5 border-t-4 md:border-t-0 md:border-l-4 border-cyan-500 flex flex-col h-1/2 md:h-full">
        <div className="p-4 bg-gray-800 flex items-center">
          <CompassIcon className="w-6 h-6 mr-3 text-cyan-400"/>
          <h2 className="text-xl font-semibold">Live Map</h2>
        </div>
        <MapComponent mapUrl={mapUrl} />
      </aside>
    </div>
  );
};

export default App;
