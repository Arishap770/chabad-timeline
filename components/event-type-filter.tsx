'use client';

import { useState } from 'react';
import { Button } from './ui/button';

export type EventTypeFilter = 'birth' | 'marriage' | 'yom-hilula' | 'nesius' | 'arrested' | 'liberation' | 'arrival' | 'other';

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

interface EventTypeFilterProps {
  onFilterChange: (selectedTypes: EventTypeFilter[]) => void;
}

export default function EventTypeFilterComponent({ onFilterChange }: EventTypeFilterProps) {
  const [selectedTypes, setSelectedTypes] = useState<Set<EventTypeFilter>>(
    new Set(EVENT_TYPES.map(t => t.type))
  );

  const handleToggle = (type: EventTypeFilter) => {
    const newSelected = new Set(selectedTypes);
    if (newSelected.has(type)) {
      newSelected.delete(type);
    } else {
      newSelected.add(type);
    }
    setSelectedTypes(newSelected);
    onFilterChange(Array.from(newSelected));
  };

  const handleSelectAll = () => {
    const allTypes = new Set(EVENT_TYPES.map(t => t.type));
    setSelectedTypes(allTypes);
    onFilterChange(Array.from(allTypes));
  };

  const handleClearAll = () => {
    setSelectedTypes(new Set());
    onFilterChange([]);
  };

  return (
    <div className="w-full mb-8 p-4 bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Filter Events by Type
          </h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSelectAll}
              className="text-xs"
            >
              All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearAll}
              className="text-xs"
            >
              None
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {EVENT_TYPES.map(({ type, label }) => (
            <label
              key={type}
              className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              <input
                type="checkbox"
                checked={selectedTypes.has(type)}
                onChange={() => handleToggle(type)}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
