import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Calendar, Shuffle, CheckCircle, AlertTriangle } from "lucide-react";

interface ScheduleDay {
  dayName: string;
  open: string; // e.g. "08:00"
  close: string; // e.g. "16:00"
  isOpen: boolean;
  notes?: string;
}

export const WEEKLY_SCHEDULE: Record<number, ScheduleDay> = {
  0: { dayName: "Sunday", open: "", close: "", isOpen: false, notes: "Closed - Bakery resting" },
  1: { dayName: "Monday", open: "", close: "", isOpen: false, notes: "Closed - Yeast prep & brewing" },
  2: { dayName: "Tuesday", open: "08:00", close: "16:00", isOpen: true, notes: "Fresh Morning Bake" },
  3: { dayName: "Wednesday", open: "08:00", close: "16:00", isOpen: true, notes: "Special Sourdough Day" },
  4: { dayName: "Thursday", open: "08:00", close: "20:00", isOpen: true, notes: "Brewery Twilight Hours" },
  5: { dayName: "Friday", open: "08:00", close: "21:00", isOpen: true, notes: "Late Night Taproom & Beats" },
  6: { dayName: "Saturday", open: "09:00", close: "16:00", isOpen: true, notes: "Weekend Brunch & Buns" },
};

export default function HoursBanner({ onTimeChange }: { onTimeChange: (dayIndex: number, hour: number) => void }) {
  // Setup standard date
  // Current local time: Friday, 12th June 2026, 02:35 AM (which has dayIndex: 5, hour: 2, minute: 35)
  const [dayIndex, setDayIndex] = useState(5); // Friday by default
  const [hour, setHour] = useState(8); // Start at 8 AM for a nice preview! Let the user adjust
  const [minute, setMinute] = useState(30);
  const [isLive, setIsLive] = useState(false); // Can capture live system time or simulation

  // Trigger callback when state changes
  useEffect(() => {
    onTimeChange(dayIndex, hour);
  }, [dayIndex, hour, onTimeChange]);

  // Synchronize dynamic live clock if active
  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      const now = new Date();
      setDayIndex(now.getDay());
      setHour(now.getHours());
      setMinute(now.getMinutes());
    }, 5000);
    return () => clearInterval(interval);
  }, [isLive]);

  // Check if open in simulated/live time
  const checkIsOpenState = (dIdx: number, hr: number, min: number) => {
    const daySched = WEEKLY_SCHEDULE[dIdx];
    if (!daySched.isOpen) return { open: false, message: "Closed Today", nextSec: "" };

    const [openH, openM] = daySched.open.split(":").map(Number);
    const [closeH, closeM] = daySched.close.split(":").map(Number);

    const currentTotalMin = hr * 60 + min;
    const openTotalMin = openH * 60 + openM;
    const closeTotalMin = closeH * 60 + closeM;

    if (currentTotalMin >= openTotalMin && currentTotalMin < closeTotalMin) {
      // Calculate hours remaining
      const remMin = closeTotalMin - currentTotalMin;
      const remH = Math.floor(remMin / 60);
      const remM = remMin % 60;
      let closingSoon = remMin <= 60;
      
      return {
        open: true,
        message: closingSoon 
          ? `Hurry, closing in ${remM} minutes!` 
          : `We are Open! (Closes in ${remH > 0 ? `${remH}h ` : ""}${remM}m)`,
        nextSec: `Closes at ${formatTime(closeH, closeM)}`
      };
    } else if (currentTotalMin < openTotalMin) {
      // Pending open today
      const waitMin = openTotalMin - currentTotalMin;
      const waitH = Math.floor(waitMin / 60);
      const waitM = waitMin % 60;
      return {
        open: false,
        message: `Currently Closed. Opens at ${formatTime(openH, openM)}`,
        nextSec: `In ${waitH > 0 ? `${waitH}h ` : ""}${waitM}m today`
      };
    } else {
      // Already closed today
      // Find next open day
      let nextDayIdx = (dIdx + 1) % 7;
      let daysCount = 1;
      while (!WEEKLY_SCHEDULE[nextDayIdx].isOpen && daysCount < 8) {
        nextDayIdx = (nextDayIdx + 1) % 7;
        daysCount++;
      }
      const nextSched = WEEKLY_SCHEDULE[nextDayIdx];
      const daySuffix = daysCount === 1 ? "Tomorrow" : `on ${nextSched.dayName}`;
      return {
        open: false,
        message: `Closed for the evening`,
        nextSec: `Opens ${daySuffix} at ${nextSched.open}`
      };
    }
  };

  const formatTime = (h: number, m: number) => {
    const ampm = h >= 12 ? "PM" : "AM";
    const displayH = h % 12 === 0 ? 12 : h % 12;
    const displayM = m.toString().padStart(2, "0");
    return `${displayH}:${displayM} ${ampm}`;
  };

  const { open: isOpen, message, nextSec } = checkIsOpenState(dayIndex, hour, minute);

  // Quick preset functions
  const setPreset = (d: number, h: number, m: number) => {
    setIsLive(false);
    setDayIndex(d);
    setHour(h);
    setMinute(m);
  };

  return (
    <div id="hours-banner-container" className="bg-white border border-stone-200 rounded-2xl shadow-sm p-5 md:p-6 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        
        {/* Left Side: Real-Time Open Indicator */}
        <div className="flex items-start gap-4">
          <div className="mt-1">
            <span className="relative flex h-4 w-4">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isOpen ? "bg-emerald-400" : "bg-amber-400"
              }`}></span>
              <span className={`relative inline-flex rounded-full h-4 w-4 ${
                isOpen ? "bg-emerald-500" : "bg-stone-400"
              }`}></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono tracking-wider text-stone-500 uppercase">Salford, UK Status</span>
              {WEEKLY_SCHEDULE[dayIndex].notes && (
                <span className="text-xs bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full font-medium">
                  {WEEKLY_SCHEDULE[dayIndex].notes}
                </span>
              )}
            </div>

            <h3 className="text-2xl font-bold text-stone-900 tracking-tight mt-1 flex items-center gap-2">
              {isOpen ? (
                <span className="text-emerald-700">{message}</span>
              ) : (
                <span className="text-stone-700">{message}</span>
              )}
            </h3>

            <p className="text-sm text-stone-500 mt-1 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-stone-400" />
              {nextSec} • Current Simulated Time: <strong className="text-stone-700">{WEEKLY_SCHEDULE[dayIndex].dayName} {formatTime(hour, minute)}</strong>
            </p>
          </div>
        </div>

        {/* Right Side: Day Travel Control Station */}
        <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-4 lg:w-96">
          <div className="flex items-center justify-between mb-3 text-xs text-stone-600 font-medium">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-fire-red" />
              Time Travel Control Panel
            </span>
            <button
              onClick={() => setIsLive(!isLive)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider transition-colors ${
                isLive 
                  ? "bg-emerald-600 text-white font-bold" 
                  : "bg-stone-200 text-stone-700 hover:bg-stone-300"
              }`}
            >
              {isLive ? "LIVE TIMING ON" : "SWITCH LIVE"}
            </button>
          </div>

          {!isLive ? (
            <div className="space-y-3">
              {/* Day selection dial */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-semibold text-stone-400 mb-1">
                  Select Day of Week
                </label>
                <div className="grid grid-cols-7 gap-1">
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <button
                      key={i}
                      id={`day-travel-btn-${i}`}
                      onClick={() => setDayIndex(i)}
                      className={`py-1 text-center text-xs font-semibold rounded-md transition-all ${
                        dayIndex === i
                          ? "bg-fire-red text-white shadow-sm"
                          : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"
                      }`}
                    >
                      {WEEKLY_SCHEDULE[i].dayName.substring(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hour slider */}
              <div>
                <div className="flex justify-between text-[10px] uppercase tracking-wider font-semibold text-stone-400 mb-1">
                  <span>Hour Pointer</span>
                  <span className="text-stone-700 font-bold">{formatTime(hour, 0)}</span>
                </div>
                <input
                  id="hour-slider-input"
                  type="range"
                  min="0"
                  max="23"
                  value={hour}
                  onChange={(e) => setHour(Number(e.target.value))}
                  className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-fire-red"
                />
              </div>

              {/* Express preset shortcuts */}
              <div className="flex flex-wrap gap-1 items-center pt-1 border-t border-stone-200">
                <span className="text-[9px] text-stone-400 uppercase font-bold mr-1">Shifts:</span>
                <button
                  id="preset-morn-bake"
                  onClick={() => setPreset(2, 8, 30)}
                  className="text-[10px] bg-white border border-stone-200 text-stone-600 px-2 py-0.5 rounded hover:bg-stone-100 font-medium"
                >
                  🍞 Tue 8:30am (Bake)
                </button>
                <button
                  id="preset-beer-night"
                  onClick={() => setPreset(5, 18, 0)}
                  className="text-[10px] bg-white border border-stone-200 text-stone-600 px-2 py-0.5 rounded hover:bg-stone-100 font-medium"
                >
                  🍺 Fri 6:00pm (Taproom)
                </button>
                <button
                  id="preset-closed-sun"
                  onClick={() => setPreset(0, 11, 0)}
                  className="text-[10px] bg-white border border-stone-200 text-stone-600 px-2 py-0.5 rounded hover:bg-stone-100 font-medium"
                >
                  💤 Sun (Closed)
                </button>
              </div>
            </div>
          ) : (
            <div className="py-4 text-center text-xs text-stone-500 font-mono">
              Synchronizing with your system machine time...
            </div>
          )}
        </div>
      </div>

      {/* Conditional Warning banner or Live Events depending on scheduling */}
      <AnimatePresence mode="wait">
        {dayIndex === 4 && hour >= 16 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex.items-start gap-2 text-amber-950 text-xs"
          >
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 inline" />
            <span className="ml-1">
              <strong>Thursday Evening Taproom Active!</strong> Lark Hill Brewery is serving fresh pints from our on-site microbrewery till 8:00 PM tonight. Sourdough pizza/focaccia boards are available now!
            </span>
          </motion.div>
        )}
        {dayIndex === 5 && hour >= 17 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 bg-fire-red/5 border border-fire-red/20 rounded-xl p-3 flex items-start gap-2 text-stone-900 text-xs"
          >
            <CheckCircle className="w-4 h-4 text-fire-red shrink-0 mt-0.5 inline" />
            <span className="ml-1">
              <strong>Friday Night Lights!</strong> Live music beats & Brewery taproom social is in full swing until 9:00 PM. Ask the barkeep about our fresh Sourdough pretzels!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
