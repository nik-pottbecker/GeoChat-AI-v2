
import React from 'react';

interface MapComponentProps {
  mapUrl: string | null;
}

const MapComponent: React.FC<MapComponentProps> = ({ mapUrl }) => {
  const defaultMapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158858.18237072596!2d-0.2416812849033181!3d51.52877184090553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon!5e0!3m2!1sen!2suk!4v1628796843474!5m2!1sen!2suk";

  return (
    <div className="flex-1 bg-gray-700 w-full h-full">
      {mapUrl ? (
        <iframe
          key={mapUrl}
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          title="Google Map"
        ></iframe>
      ) : (
        <div className="flex flex-col items-center justify-center h-full p-4 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10v-5m6 5v-5m-6-3l6-3m6 3l-6-3" />
          </svg>
          <p className="text-gray-400">The map will update here when you search for a location.</p>
        </div>
      )}
    </div>
  );
};

export default MapComponent;
