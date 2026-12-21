import { useEffect, useRef, useState } from "react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { FiCalendar, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import "./CustomCalendar.css";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function CustomCalendar({ value, onChange, placeholder = "Select Due Date" }) {
  const containerRef = useRef(null);
  const selectedDate = value ? parseISO(value) : null;
  const [open, setOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(selectedDate || new Date());

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentMonth)),
    end: endOfWeek(endOfMonth(currentMonth)),
  });

  const handleSelect = (day) => {
    onChange(format(day, "yyyy-MM-dd"));
    setOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange("");
    setOpen(false);
  };

  return (
    <div className="tf-calendar" ref={containerRef}>
      <button
        type="button"
        className={`tf-cal-trigger ${open ? "is-open" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={selectedDate ? "tf-cal-value" : "tf-cal-placeholder"}>
          {selectedDate ? format(selectedDate, "MMM dd, yyyy") : placeholder}
        </span>

        <span className="tf-cal-actions">
          {selectedDate && (
            <span
              role="button"
              tabIndex={0}
              className="tf-cal-clear-icon"
              onClick={handleClear}
              onKeyDown={(e) => e.key === "Enter" && handleClear(e)}
              title="Clear date"
            >
              <FiX size={15} />
            </span>
          )}
          <FiCalendar className="tf-cal-icon" size={18} />
        </span>
      </button>

      {open && (
        <div className="tf-cal-popover">
          <div className="tf-cal-header">
            <span className="tf-cal-month">
              {format(currentMonth, "MMMM yyyy")}
            </span>
            <div className="tf-cal-nav">
              <button
                type="button"
                className="tf-cal-nav-btn"
                onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
                aria-label="Previous month"
              >
                <FiChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="tf-cal-nav-btn"
                onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
                aria-label="Next month"
              >
                <FiChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="tf-cal-weekdays">
            {WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="tf-cal-grid">
            {days.map((day) => {
              const outside = !isSameMonth(day, currentMonth);
              const selected = selectedDate && isSameDay(day, selectedDate);
              const today = isToday(day);

              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => handleSelect(day)}
                  className={[
                    "tf-cal-day",
                    outside ? "is-outside" : "",
                    selected ? "is-selected" : "",
                    today && !selected ? "is-today" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {format(day, "d")}
                </button>
              );
            })}
          </div>

          <div className="tf-cal-footer">
            <button
              type="button"
              className="tf-cal-footer-btn"
              onClick={handleClear}
            >
              Clear
            </button>
            <button
              type="button"
              className="tf-cal-footer-btn is-accent"
              onClick={() => {
                const now = new Date();
                setCurrentMonth(now);
                handleSelect(now);
              }}
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
