import React from 'react';

const SchemaMarkup = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "name": "HydroGaz24 Robert Kozka",
    "image": "", 
    "@id": "",
    "url": "https://hydrogaz24.pl",
    "telephone": "+48508261086",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ul. Świętej Trójcy 11",
      "addressLocality": "Poznań",
      "postalCode": "61-482",
      "addressCountry": "PL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 52.3857,
      "longitude": 16.9158
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "sameAs": []
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default SchemaMarkup;
