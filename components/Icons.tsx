
import React from 'react';

export const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
  </svg>
);

export const BotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M4.5 3.75a3 3 0 00-3 3v10.5a3 3 0 003 3h15a3 3 0 003-3V6.75a3 3 0 00-3-3h-15zm4.125 3a.75.75 0 000 1.5h6.75a.75.75 0 000-1.5h-6.75zm0 3.75a.75.75 0 000 1.5h6.75a.75.75 0 000-1.5h-6.75zm0 3.75a.75.75 0 000 1.5h4.5a.75.75 0 000-1.5h-4.5z" clipRule="evenodd" />
  </svg>
);

export const UserIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
  </svg>
);

export const GoogleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 48 48" {...props}>
        <path fill="#4caf50" d="M44,24c0-1.7-0.1-3.4-0.4-5H24v9.5h11.2c-0.5,3.1-2,5.8-4.5,7.6v6.1h7.8C41.8,39.6,44,32.3,44,24z"></path>
        <path fill="#f44336" d="M24,44c6.5,0,12-2.1,16-5.7l-7.8-6.1c-2.1,1.4-4.8,2.3-7.9,2.3c-6.1,0-11.2-4.1-13-9.6H3.3v6.3 C7.7,39,15.2,44,24,44z"></path>
        <path fill="#ffc107" d="M10.7,28.6c-0.4-1.2-0.6-2.5-0.6-3.8s0.2-2.6,0.6-3.8V14.7H3.3C2.1,17.3,1.5,20.5,1.5,24 s0.6,6.7,1.8,9.3L10.7,28.6z"></path>
        <path fill="#2196f3" d="M24,10.7c3.5,0,6.6,1.2,9.1,3.6l6.9-6.9C36,2.6,30.5,0,24,0C15.2,0,7.7,5,3.3,11.7l7.4,6.3 C12.8,14.8,17.9,10.7,24,10.7z"></path>
    </svg>
);

export const MapPinIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a22.953 22.953 0 002.44-1.657l4.782-4.781a8.25 8.25 0 00-11.668-11.668 8.25 8.25 0 00-1.657 2.441l-4.78 4.781a22.954 22.954 0 00-1.657 2.44l-.04.07-.016.028a.76.76 0 000 .723l.016.028.04.071a22.953 22.953 0 001.657 2.44l4.781 4.782zM12 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd" />
    </svg>
);

export const CompassIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.75L14.25 6l-2.25 2.25-2.25-2.25L12 3.75zM12 20.25L9.75 18l2.25-2.25 2.25 2.25L12 20.25zM3.75 12l2.25-2.25L8.25 12l-2.25 2.25L3.75 12zM18 12l2.25 2.25L18 16.5l-2.25-2.25L18 12z" />
    </svg>
);
