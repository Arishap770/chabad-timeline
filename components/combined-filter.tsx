'use client';

import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type EventTypeFilter = 'birth' | 'marriage' | 'yom-hilula' | 'nesius' | 'arrested' | 'liberation' | 'arrival' | 'other';

interface CombinedFilterProps {
  onRebbeFilterChange: (filters: string[]) => void;
  onEventTypeFilterChange: (filters: EventTypeFilter[]) => void;
}

const REBBEIM = [
  'Alter Rebbe',
  'Mitteler Rebbe',
  'Tzemach Tzedek',
  'Rebbe Maharash',
  'Rebbe Rashab',
  'Frierdiker Rebbe',
  'Lubavitcher Rebbe',
];

const EVENT_TYPES: { type: EventTypeFilter; label: string }[] = [
  { type: 'birth', label: 'Birth' },
  { type: 'marriage', label: 'Marriage' },
  { type: 'yom-hilula', label: 'Yom Hilula' },
  { type: 'nesius', label: 'Nesius' },
  { type: 'arrested', label: 'Arrested' },
  { type: 'liberation', label: 'Liberation' },
  { type: 'arrival', label: 'Arrival' },
  { type: 'other', label: 'Other' },
];

export default function CombinedFilter({ onRebbeFilterChange, onEventTypeFilterChange }: CombinedFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRebbeim, setSelectedRebbeim] = useState<string[]>([]);
  const [selectedEventTypes, setSelectedEventTypes] = useState<Set<EventTypeFilter>>(
    new Set(EVENT_TYPES.map(t => t.type))
  );

  const toggleRebbeFilter = (rebbe: string) => {
    const newSelected = selectedRebbeim.includes(rebbe)
      ? selectedRebbeim.filter((r) => r !== rebbe)
      : [...selectedRebbeim, rebbe];
    
    setSelectedRebbeim(newSelected);
    onRebbeFilterChange(newSelected);
  };

  const toggleEventType = (type: EventTypeFilter) => {
    const newSelected = new Set(selectedEventTypes);
    if (newSelected.has(type)) {
      newSelected.delete(type);
    } else {
      newSelected.add(type);
    }
    setSelectedEventTypes(newSelected);
    onEventTypeFilterChange(Array.from(newSelected));
  };

  const clearAllFilters = () => {
    setSelectedRebbeim([]);
    setSelectedEventTypes(new Set(EVENT_TYPES.map(t => t.type)));
    onRebbeFilterChange([]);
    onEventTypeFilterChange(Array.from(EVENT_TYPES.map(t => t.type)));
  };

  const totalFilters = selectedRebbeim.length + selectedEventTypes.size;
  const rebbeFilterActive = selectedRebbeim.length > 0;
  const eventTypeFilterActive = selectedEventTypes.size < EVENT_TYPES.length;

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="gap-2 text-xs sm:text-sm font-geist"
      >
        Filter
        {(rebbeFilterActive || eventTypeFilterActive) && (
          <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
            {selectedRebbeim.length + (EVENT_TYPES.length - selectedEventTypes.size)}
          </span>
        )}
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute top-full right-0 mt-2 w-80 bg-background border border-border rounded-lg shadow-lg z-50 overflow-hidden font-geist">
            
            {/* Header */}
            <div className="p-2 border-b border-border flex items-center justify-between bg-muted/50">
              <span className="font-semibold text-xs">Filters</span>
              {(rebbeFilterActive || eventTypeFilterActive) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="h-auto py-1 px-2 text-xs"
                >
                  Clear All
                </Button>
              )}
            </div>

            <div className="max-h-96 overflow-y-auto">
              
              {/* By Rebbe Section */}
              <div>
                <div className="px-4 py-1.5 bg-muted/30 border-b border-border">
                  <h3 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">By Rebbe</h3>
                </div>
                {REBBEIM.map((rebbe) => (
                  <label
                    key={rebbe}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-accent cursor-pointer transition-colors border-b border-border/50 last:border-b-0"
                  >
                    <input
                      type="checkbox"
                      checked={selectedRebbeim.includes(rebbe)}
                      onChange={() => toggleRebbeFilter(rebbe)}
                      className="w-3.5 h-3.5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className="text-xs">{rebbe}</span>
                  </label>
                ))}
              </div>

              {/* By Event Type Section */}
              <div>
                <div className="px-4 py-1.5 bg-muted/30 border-b border-border">
                  <h3 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">By Event Type</h3>
                </div>
                {EVENT_TYPES.map(({ type, label }) => (
                  <label
                    key={type}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-accent cursor-pointer transition-colors border-b border-border/50 last:border-b-0"
                  >
                    <input
                      type="checkbox"
                      checked={selectedEventTypes.has(type)}
                      onChange={() => toggleEventType(type)}
                      className="w-3.5 h-3.5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className="text-xs">{label}</span>
                  </label>
                ))}
              </div>

            </div>

            {/* Footer - Selected Items */}
            {(rebbeFilterActive || eventTypeFilterActive) && (
              <div className="p-2 border-t border-border bg-muted/50">
                <div className="flex flex-wrap gap-1.5">
                  {selectedRebbeim.map((rebbe) => (
                    <span
                      key={rebbe}
                      className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-1.5 py-0.5 rounded-md text-[10px]"
                    >
                      {rebbe}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRebbeFilter(rebbe);
                        }}
                        className="hover:bg-primary-foreground/20 rounded-full p-0.5"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </span>
                  ))}
                  {Array.from(selectedEventTypes).map((type) => {
                    const label = EVENT_TYPES.find(t => t.type === type)?.label || type;
                    return (
                      <span
                        key={type}
                        className="inline-flex items-center gap-1 bg-blue-600 text-white px-1.5 py-0.5 rounded-md text-[10px]"
                      >
                        {label}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleEventType(type);
                          }}
                          className="hover:bg-white/20 rounded-full p-0.5"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
