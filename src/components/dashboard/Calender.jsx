import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// helper: format date as YYYY-MM-DD using local date (avoids timezone shifts)
const formatDateLocal = (d) => {
  const date = d instanceof Date ? d : new Date(d);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const isSameDate = (a, b) => (
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate()
);

export default function Calendar({ isDarkMode = false, events = [], onEventClick }) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(new Date());

  // normalize events into a lookup by YYYY-MM-DD for fast access
  const eventsByDate = useMemo(() => {
    const map = {};
    (events || []).forEach((ev) => {
      const key = ev.date instanceof Date ? formatDateLocal(ev.date) : String(ev.date);
      if (!map[key]) map[key] = [];
      map[key].push(ev);
    });
    return map;
  }, [events]);

  const startDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const totalCells = Math.ceil((startDay + daysInMonth) / 7) * 7;

  const grid = Array.from({ length: totalCells }, (_, idx) => {
    const dayNumber = idx - startDay + 1; // may be <= 0 (prev month) or > daysInMonth (next month)
    return new Date(currentMonth.getFullYear(), currentMonth.getMonth(), dayNumber);
  });

  const goPrev = () => setCurrentMonth(m => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  const goNext = () => setCurrentMonth(m => new Date(m.getFullYear(), m.getMonth() + 1, 1));
  const goToday = () => {
    const now = new Date();
    setCurrentMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    setSelectedDate(now);
  };

  const monthLabel = currentMonth.toLocaleString(undefined, { month: 'long', year: 'numeric' });

  // Dark mode classes
  const cardClasses = isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-gray-200 text-gray-900';
  const subtleText = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const hoverBg = isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100';
  const todayBadge = isDarkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700';
  const eventItem = isDarkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50';
  const dayBg = isDarkMode ? 'bg-gray-900' : 'bg-gray-50';
  const dayText = isDarkMode ? 'text-gray-300' : 'text-gray-900';

  const selectedKey = formatDateLocal(selectedDate);
  const selectedEvents = eventsByDate[selectedKey] || [];

  return (
    <div className={`rounded-xl border ${cardClasses} p-4 max-w-md mx-auto`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button onClick={goPrev} className={`p-2 rounded ${hoverBg}`}>
            <ChevronLeft size={18} />
          </button>
          <div className="text-base font-semibold">{monthLabel}</div>
          <button onClick={goNext} className={`p-2 rounded ${hoverBg}`}>
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setSelectedDate(new Date())} className={`px-3 py-1 rounded border text-sm ${hoverBg}`}>
            Today
          </button>
          <button onClick={goToday} className="px-3 py-1 rounded bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm hover:shadow">
            Go to current month
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-[2px] mb-1">
        {WEEKDAYS.map((d) => (
          <div key={d} className={`text-xs font-medium text-center ${subtleText}`}>{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-[2px] mb-1">
        {grid.map((dateObj, idx) => {
          const isCurrentMonth = dateObj.getMonth() === currentMonth.getMonth();
          const today = isSameDate(dateObj, new Date());
          const selected = isSameDate(dateObj, selectedDate);
          const dayKey = formatDateLocal(dateObj);
          const dots = (eventsByDate[dayKey] || []).length;

          return (
            <button
              key={idx}
              onClick={() => setSelectedDate(dateObj)}
              className={`aspect-square p-1.5 rounded-lg text-left flex flex-col justify-between transition-colors
                ${isCurrentMonth ? `${dayBg} ${dayText}` : 'opacity-50 cursor-default'}
                ${selected 
                  ? 'ring-2 ring-blue-500 bg-gradient-to-r from-blue-600 to-blue-500 text-white' 
                  : isDarkMode 
                    ? 'hover:bg-gray-700' 
                    : 'hover:bg-gray-100'}`}
              aria-pressed={selected}
              aria-label={`Day ${dateObj.getDate()} ${isCurrentMonth ? '' : '(not in month)'}${dots ? ` - ${dots} events` : ''}`}
            >
              <div className="flex items-start justify-between">
                <div className={`text-sm font-medium ${selected ? 'text-white' : ''}`}>{dateObj.getDate()}</div>
                {today && !selected && (
                  <div className={`text-xs px-0.5 py-0.5 rounded-full border ${todayBadge}`}>Today</div>
                )}
              </div>

              <div className="flex items-end gap-1">
                {/* show up to 3 colored dots for events */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(3, dots) }).map((_, i) => (
                    <span key={i} className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected day events */}
      <div className={`mt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} pt-4`}>
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-semibold">Events — {selectedDate.toDateString()}</h4>
          <div className={`text-sm ${subtleText}`}>{selectedEvents.length} item(s)</div>
        </div>

        {selectedEvents.length === 0 ? (
          <div className={`py-4 text-sm ${subtleText}`}>No events for this day. Click any date to view events.</div>
        ) : (
          <ul className="space-y-2">
            {selectedEvents.map(ev => (
              <li 
                key={ev.id} 
                className={`p-3 rounded-lg border ${eventItem} transition-colors cursor-pointer`} 
                onClick={() => onEventClick && onEventClick(ev)}
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium">{ev.title}</div>
                  <div className={`text-xs ${subtleText}`}>{ev.time || ''}</div>
                </div>
                {ev.description && <div className={`text-sm ${subtleText} mt-1`}>{ev.description}</div>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}