
import React, { useMemo } from 'react';
import type { ChatMessage } from '../types';
import { BotIcon, UserIcon, GoogleIcon, MapPinIcon } from './Icons';

interface ChatMessageProps {
  message: ChatMessage;
}

declare global {
    interface Window {
        marked: {
            parse(markdownString: string): string;
        };
    }
}

const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  const renderedContent = useMemo(() => {
    if (typeof window.marked === 'undefined') {
        return message.content;
    }
    const rawMarkup = window.marked.parse(message.content);
    return { __html: rawMarkup };
  }, [message.content]);

  return (
    <div className={`flex items-start space-x-4 ${!isModel ? 'justify-end' : ''}`}>
      {isModel && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
          <BotIcon className="w-6 h-6 text-cyan-400" />
        </div>
      )}
      <div className={`max-w-xl lg:max-w-2xl ${isModel ? 'order-2' : 'order-1'}`}>
        <div
          className={`px-5 py-3 rounded-2xl ${
            isModel
              ? 'bg-gray-800 rounded-bl-none'
              : 'bg-cyan-700 text-white rounded-br-none'
          }`}
        >
          <div className="prose prose-invert prose-p:my-2 prose-headings:my-3" dangerouslySetInnerHTML={renderedContent} />
        </div>
        {isModel && message.sources && message.sources.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.sources.map((source, index) => (
              <a
                key={index}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-xs bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded-full transition-colors"
              >
                {source.type === 'web' ? <GoogleIcon className="w-4 h-4 mr-1.5"/> : <MapPinIcon className="w-4 h-4 mr-1.5"/>}
                <span className="truncate max-w-xs">{source.title}</span>
              </a>
            ))}
          </div>
        )}
      </div>
      {!isModel && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center order-2">
          <UserIcon className="w-6 h-6 text-gray-400" />
        </div>
      )}
    </div>
  );
};

export default ChatMessageComponent;
