"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Music, ArrowLeft, ChevronDown, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DetailedEvent } from "@/lib/detailed-events-data";
import { ShareCardModal } from "@/components/share-card-modal";

export interface DetailedEventPageContentProps {
  event: DetailedEvent;
}

// Helper function to check if content is placeholder
const isPlaceholder = (content: string): boolean => {
  if (typeof content !== 'string') return false;
  return content.startsWith("[Add") || content.includes("placeholder");
};

// Helper to filter out placeholder items from arrays
const filterPlaceholders = <T extends string | { text: string } | { text: string; source: string }>(items: T[]): T[] => {
  return items.filter(item => {
    if (typeof item === 'string') {
      return !isPlaceholder(item);
    }
    return !isPlaceholder(item.text);
  });
};

// Helper to parse markdown-style links with tooltips [text](url "tooltip|imagePath")
const parseLinksWithTooltips = (text: string) => {
  const linkRegex = /\[([^\]]+)\]\(([^)"]+)(?:\s+"([^"]+)")?\)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    const [fullMatch, linkText, url, tooltipData] = match;
    
    // Parse tooltip data - format: "text|imagePath"
    let tooltipText = tooltipData;
    let imagePath = null;
    if (tooltipData && tooltipData.includes('|')) {
      const [text, image] = tooltipData.split('|');
      tooltipText = text;
      imagePath = image;
    }
    
    // Add text before the link
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    
    // Add the link with tooltip
    parts.push(
      <Link
        key={match.index}
        href={url}
        className="text-blue-400 hover:text-blue-300 underline decoration-blue-400/30 hover:decoration-blue-300 transition-colors relative group"
      >
        {linkText}
        {tooltipText && (
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl border border-slate-700 overflow-hidden flex flex-col items-center">
            {imagePath && (
              <img 
                src={imagePath} 
                alt={tooltipText}
                className="w-48 h-32 object-cover mx-auto"
              />
            )}
            <div className="px-3 py-2 text-center whitespace-nowrap">
              {tooltipText}
            </div>
          </span>
        )}
      </Link>
    );
    
    lastIndex = match.index + fullMatch.length;
  }
  
  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  
  return parts.length > 0 ? parts : text;
};

export function DetailedEventPageContent({
  event,
}: DetailedEventPageContentProps) {
  const [expandedCustoms, setExpandedCustoms] = useState<string | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Filter out placeholder content
  const sichos = filterPlaceholders(event.sichos);
  const maamarim = filterPlaceholders(event.maamarim);
  const igros = filterPlaceholders(event.igros);
  const historicalDocuments = filterPlaceholders(event.historicalDocuments);
  const seferHaToldos = filterPlaceholders(event.seferHaToldos);
  const seferHaSichos = filterPlaceholders(event.seferHaSichos);
  const hayomYom = filterPlaceholders(event.hayomYom);
  const quotes = filterPlaceholders(event.quotes);
  const images = filterPlaceholders(event.media.images);
  const videos = filterPlaceholders(event.media.videos);

  return (
    <div className="min-h-screen bg-black">
      {/* Header Navigation */}
      <div className="sticky top-0 z-40 border-b border-slate-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/75">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-slate-300 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
        </div>
      </div>

      <main className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ${
        event.id === "passing-alter-rebbe" ? "text-sm" : ""
      }`}>
        {/* Title Section */}
        <div className="mb-8">
          <h1 className={`font-bold mb-4 text-white ${
            event.id === "passing-alter-rebbe" ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl"
          }`}>
            {event.title}
          </h1>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-xs md:text-sm text-slate-300">
            <div>
              <p className="font-semibold text-white">
                {event.hebrewDate}
              </p>
              <p className="text-xs text-slate-500">
                Hebrew Date
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                {event.secularDate}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Secular Date
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                {event.chabadYear}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Chabad Year
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                {event.location}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Location
              </p>
            </div>
          </div>
        </div>

        {/* Short Description */}
        <div className="mb-8 p-4 bg-blue-950/30 border border-blue-800 rounded-lg">
          <p className="text-sm md:text-base text-slate-100">
            {event.shortDescription}
          </p>
        </div>

        {/* Niggun Player */}
        {event.media.niggunim.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
              <Music className="w-6 h-6" />
              Music
            </h2>
            <div className="space-y-3">
              {event.media.niggunim.map((niggun, idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 rounded-lg p-4">
                  <p className="text-slate-200 text-sm mb-2">Niggun: {niggun.name}</p>
                  {niggun.file ? (
                    <audio 
                      controls 
                      className="w-full bg-slate-800 rounded"
                      style={{
                        colorScheme: 'dark'
                      }}
                    >
                      <source src={niggun.file} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                  ) : (
                    <p className="text-slate-400 text-sm italic">Audio file coming soon</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Background */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-4 text-white">
            Background
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
            {event.background}
          </p>
        </div>

        {/* Aftermath & Impact */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-4 text-white">
            Aftermath & Impact
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
            {parseLinksWithTooltips(event.aftermathImpact)}
          </p>
        </div>

        {/* Sources Grid */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-white">
            Sources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Sichos */}
            {event.sichos && event.sichos.length > 0 && (
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                <h3 className="font-semibold text-white mb-2 text-sm">
                  Sichos
                </h3>
                <ul className="text-sm text-slate-300 space-y-2">
                  {sichos.map((item, idx) => (
                    <li key={idx} className="list-disc list-inside">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Maamarim */}
            {maamarim.length > 0 && (
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                <h3 className="font-semibold text-white mb-2">
                  Maamarim
                </h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  {maamarim.map((item, idx) => (
                    <li key={idx} className="list-disc list-inside">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Igros */}
            {igros.length > 0 && (
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                <h3 className="font-semibold text-white mb-2">
                  Igros (Letters)
                </h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  {igros.map((item, idx) => (
                    <li key={idx} className="list-disc list-inside">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Historical Documents */}
            {historicalDocuments.length > 0 && (
                <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                  <h3 className="font-semibold text-white mb-2">
                    Historical Documents
                  </h3>
                  <ul className="text-sm text-slate-300 space-y-1">
                    {historicalDocuments.map((item, idx) => (
                      <li key={idx} className="list-disc list-inside">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {/* Sefer HaToldos */}
            {seferHaToldos.length > 0 && (
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                <h3 className="font-semibold text-white mb-2">
                  Sefer HaToldos
                </h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  {seferHaToldos.map((item, idx) => (
                    <li key={idx} className="list-disc list-inside">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sefer HaSichos */}
            {seferHaSichos.length > 0 && (
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                <h3 className="font-semibold text-white mb-2">
                  Sefer HaSichos
                </h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  {seferHaSichos.map((item, idx) => (
                    <li key={idx} className="list-disc list-inside">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Hayom Yom */}
            {hayomYom.length > 0 && (
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 md:col-span-2">
                <h3 className="font-semibold text-white mb-2">
                  Hayom Yom
                </h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  {hayomYom.map((item, idx) => (
                    <li key={idx} className="list-disc list-inside">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Customs Toggle Cards */}
        {Object.values(event.customs).some((val) => val) && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-6 text-white">
              Chabad Customs for This Day
            </h2>
            <div className="space-y-3">
              {event.customs.tachnun && (
                <div
                  className="border border-slate-800 rounded-lg overflow-hidden"
                  onClick={() =>
                    setExpandedCustoms(
                      expandedCustoms === "tachnun" ? null : "tachnun"
                    )
                  }
                >
                  <button className="w-full px-4 py-3 flex items-center justify-between bg-slate-900 hover:bg-slate-800 text-left cursor-pointer">
                    <span className="font-semibold text-white text-sm">
                      No Tachnun (Confession of Sins)
                      <span className="ml-2 text-xs bg-green-900/50 px-2 py-1 rounded text-green-200">
                        Yes
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform text-slate-300 ${
                        expandedCustoms === "tachnun" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedCustoms === "tachnun" && (
                    <div className="px-4 py-3 bg-black border-t border-slate-800 text-slate-300 text-sm">
                      <p className="mb-2">The recitation of Tachnun is omitted on this day.</p>
                      {event.customs.tachnunReason && (
                        <p className="text-slate-400 italic">
                          <strong>Reason:</strong> {event.customs.tachnunReason}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
              {!event.customs.tachnun && (
                <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white text-sm">
                      Tachnun (Confession of Sins)
                    </span>
                    <span className="text-xs bg-slate-800/50 px-2 py-1 rounded text-slate-300">
                      Said Normally
                    </span>
                  </div>
                </div>
              )}

              {event.customs.kiddush && (
                <div
                  className="border border-slate-800 rounded-lg overflow-hidden"
                  onClick={() =>
                    setExpandedCustoms(
                      expandedCustoms === "kiddush" ? null : "kiddush"
                    )
                  }
                >
                  <button className="w-full px-4 py-3 flex items-center justify-between bg-slate-900 hover:bg-slate-800 text-left cursor-pointer\">
                    <span className="font-semibold text-white\">
                      Special Kiddush
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform text-slate-300 ${
                        expandedCustoms === "kiddush" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedCustoms === "kiddush" && (
                    <div className="px-4 py-3 bg-black border-t border-slate-800 text-slate-300 text-sm\">
                      A special Kiddush is held to commemorate this day of
                      significance in Chabad history.
                    </div>
                  )}
                </div>
              )}

              {event.customs.tehillim && (
                <div
                  className="border border-slate-800 rounded-lg overflow-hidden"
                  onClick={() =>
                    setExpandedCustoms(
                      expandedCustoms === "tehillim" ? null : "tehillim"
                    )
                  }
                >
                  <button className="w-full px-4 py-3 flex items-center justify-between bg-slate-900 hover:bg-slate-800 text-left cursor-pointer\">
                    <span className="font-semibold text-white\">
                      Special Tehillim (Psalms)
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform text-slate-300 ${
                        expandedCustoms === "tehillim" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedCustoms === "tehillim" && (
                    <div className="px-4 py-3 bg-black border-t border-slate-800 text-slate-300 text-sm\">
                      Specific chapters of Psalms are recited in special honor
                      of this day.
                    </div>
                  )}
                </div>
              )}

              {event.customs.farbrengen && (
                <div
                  className="border border-slate-800 rounded-lg overflow-hidden"
                  onClick={() =>
                    setExpandedCustoms(
                      expandedCustoms === "farbrengen" ? null : "farbrengen"
                    )
                  }
                >
                  <button className="w-full px-4 py-3 flex items-center justify-between bg-slate-900 hover:bg-slate-800 text-left cursor-pointer\">
                    <span className="font-semibold text-white\">
                      Farbrengen (Chassidic Gathering)
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform text-slate-300 ${
                        expandedCustoms === "farbrengen" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedCustoms === "farbrengen" && (
                    <div className="px-4 py-3 bg-black border-t border-slate-800 text-slate-300 text-sm\">
                      A Farbrengen is held where Chassidim gather to sing,
                      share teachings, and strengthen their connection to
                      Chabad.
                    </div>
                  )}
                </div>
              )}

              {event.customs.specialLearning && (
                <div
                  className="border border-slate-800 rounded-lg overflow-hidden"
                  onClick={() =>
                    setExpandedCustoms(
                      expandedCustoms === "specialLearning"
                        ? null
                        : "specialLearning"
                    )
                  }
                >
                  <button className="w-full px-4 py-3 flex items-center justify-between bg-slate-900 hover:bg-slate-800 text-left cursor-pointer\">
                    <span className="font-semibold text-white\">
                      Special Learning
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform text-slate-300 ${
                        expandedCustoms === "specialLearning" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedCustoms === "specialLearning" && (
                    <div className="px-4 py-3 bg-black border-t border-slate-800 text-slate-300 text-sm\">
                      {event.customs.specialLearning}
                    </div>
                  )}
                </div>
              )}

              {event.customs.kapota && (
                <div
                  className="border border-slate-800 rounded-lg overflow-hidden"
                  onClick={() =>
                    setExpandedCustoms(
                      expandedCustoms === "kapota" ? null : "kapota"
                    )
                  }
                >
                  <button className="w-full px-4 py-3 flex items-center justify-between bg-slate-900 hover:bg-slate-800 text-left cursor-pointer\">
                    <span className="font-semibold text-white\">
                      Wearing Kapota (Chassidic Coat)
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform text-slate-300 ${
                        expandedCustoms === "kapota" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedCustoms === "kapota" && (
                    <div className="px-4 py-3 bg-black border-t border-slate-800 text-slate-300 text-sm\">
                      The Kapota (traditional black Chassidic coat) is worn as
                      a sign of special respect and celebration.
                    </div>
                  )}
                </div>
              )}

              {event.customs.writePan && (
                <div
                  className="border border-slate-800 rounded-lg overflow-hidden"
                  onClick={() =>
                    setExpandedCustoms(
                      expandedCustoms === "writePan" ? null : "writePan"
                    )
                  }
                >
                  <button className="w-full px-4 py-3 flex items-center justify-between bg-slate-900 hover:bg-slate-800 text-left cursor-pointer">
                    <span className="font-semibold text-white">
                      Writing a Pan (Letter) to the Rebbe
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform text-slate-300 ${
                        expandedCustoms === "writePan" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedCustoms === "writePan" && (
                    <div className="px-4 py-3 bg-black border-t border-slate-800 text-slate-300 text-sm">
                      It is customary to write a Pan (letter) to the Rebbe on this day, asking for blessings and guidance.
                    </div>
                  )}
                </div>
              )}

              {event.customs.extraTzedaka && (
                <div
                  className="border border-slate-800 rounded-lg overflow-hidden"
                  onClick={() =>
                    setExpandedCustoms(
                      expandedCustoms === "extraTzedaka" ? null : "extraTzedaka"
                    )
                  }
                >
                  <button className="w-full px-4 py-3 flex items-center justify-between bg-slate-900 hover:bg-slate-800 text-left cursor-pointer">
                    <span className="font-semibold text-white">
                      Extra Tzedaka (Charity)
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform text-slate-300 ${
                        expandedCustoms === "extraTzedaka" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedCustoms === "extraTzedaka" && (
                    <div className="px-4 py-3 bg-black border-t border-slate-800 text-slate-300 text-sm">
                      It is customary to give extra Tzedaka (charity) on this day as a merit and to increase acts of kindness.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quotes */}
        {quotes.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-6 text-white">
              Quotes from the Rebbeim
            </h2>
            <div className="space-y-4">
              {quotes.map((quote, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-slate-900 border border-amber-800 rounded-lg italic"
                >
                  <p className="text-slate-100 mb-2">
                    "{quote.text}"
                  </p>
                  <p className="text-sm text-slate-400">
                    — {quote.source}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-slate-800 pt-8 mt-12 pb-32">
          <p className="text-center text-sm text-slate-400">
            Learn more about Chabad history and teachings on our timeline.
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <Button 
              onClick={() => setIsShareModalOpen(true)}
              variant="outline" 
              className="gap-2 bg-transparent text-slate-300 hover:bg-slate-800"
            >
              <Share2 className="w-4 h-4" />
              Share Event
            </Button>
            <Link href="/">
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                Return to Timeline
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Floating Fixed Button for Mobile - Always Accessible */}
      <div className="fixed bottom-6 right-6 z-30 md:hidden">
        <Link href="/">
          <Button className="gap-2 bg-primary hover:bg-primary/90 rounded-full shadow-lg h-14 px-4">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </Link>
      </div>

      {/* Share Modal */}
      <ShareCardModal 
        event={event}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}
