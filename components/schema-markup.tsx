export function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://chabad-timeline.vercel.app/#website",
        "url": "https://chabad-timeline.vercel.app",
        "name": "Chabad Timeline",
        "description": "Interactive timeline of Chabad history, Lubavitch history, and Chabad Rebbeim biographies",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://chabad-timeline.vercel.app/?search={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://chabad-timeline.vercel.app/#organization",
        "name": "Chabad Timeline",
        "url": "https://chabad-timeline.vercel.app",
        "description": "A comprehensive interactive timeline exploring Chabad history from 1745 to today, featuring detailed Rebbe biography and the contributions of Chabad Rebbeim",
        "sameAs": [
          "https://www.facebook.com/chabad",
          "https://www.instagram.com/chabad"
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://chabad-timeline.vercel.app/#webpage",
        "url": "https://chabad-timeline.vercel.app",
        "name": "Chabad Timeline - Interactive Chabad History",
        "description": "Explore the complete Chabad history and Lubavitch history from 1745 to today through interactive Chabad timeline. Learn about Chabad Rebbeim and their rebbe biography.",
        "isPartOf": {
          "@id": "https://chabad-timeline.vercel.app/#website"
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
