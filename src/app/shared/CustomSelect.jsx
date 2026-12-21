import { useEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import "./CustomSelect.css";

export default function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  compact = false,
  variant = "dark",
}) {
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);

  const normalizedValue = String(value ?? "").toLowerCase();
  const selectedOption = options.find(
    (opt) => opt.value.toLowerCase() === normalizedValue
  );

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

  const rootClasses = [
    "tf-select",
    compact ? "tf-select-compact" : "",
    variant === "light" ? "tf-select-light" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses} ref={containerRef}>
      <button
        type="button"
        className={`tf-select-trigger ${open ? "is-open" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="tf-select-label">
          {selectedOption?.dot && (
            <span
              className="tf-select-dot"
              style={{ backgroundColor: selectedOption.dot }}
            />
          )}
          <span className={selectedOption ? "tf-select-value" : "tf-select-placeholder"}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <span className="tf-select-arrow-wrap">
          <FiChevronDown
            size={compact ? 15 : 18}
            className={`tf-select-arrow ${open ? "is-rotated" : ""}`}
          />
        </span>
      </button>

      {open && (
        <div className="tf-select-menu">
          {options.map((opt) => {
            const active = opt.value.toLowerCase() === normalizedValue;
            return (
              <button
                key={opt.value}
                type="button"
                className={`tf-select-option ${active ? "is-active" : ""}`}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                <span className="tf-select-label">
                  {opt.dot && (
                    <span
                      className="tf-select-dot"
                      style={{ backgroundColor: opt.dot }}
                    />
                  )}
                  <span>{opt.label}</span>
                </span>
                {active && <FiCheck size={16} className="tf-select-check" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
