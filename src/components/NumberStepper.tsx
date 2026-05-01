import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface NumberStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
}

export function NumberStepper({ value, onChange, min = 1, max = 120, label }: NumberStepperProps) {
  const [draft, setDraft] = useState<string>(String(value));
  const [isFocused, setIsFocused] = useState(false);

  const clamp = (v: number) => Math.min(max, Math.max(min, v));

  const increment = () => {
    const next = clamp(value + 1);
    onChange(next);
    setDraft(String(next));
  };

  const decrement = () => {
    const next = clamp(value - 1);
    onChange(next);
    setDraft(String(next));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Allow empty string and digits only while typing
    if (raw === '' || /^\d+$/.test(raw)) {
      setDraft(raw);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    const num = parseInt(draft, 10);
    if (isNaN(num) || draft === '') {
      onChange(min);
      setDraft(String(min));
    } else {
      const clamped = clamp(num);
      onChange(clamped);
      setDraft(String(clamped));
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    e.target.select();
  };

  // Keep draft in sync with external value changes (e.g. from buttons) when not focused
  const displayValue = isFocused ? draft : String(value);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      increment();
    } else {
      decrement();
    }
  };

  return (
    <div className="number-stepper">
      <label className="stepper-label">{label}</label>
      <div className="stepper-control" onWheel={handleWheel}>
        <button
          className="stepper-btn stepper-up"
          onClick={increment}
          disabled={value >= max}
          type="button"
          aria-label={`Increase ${label}`}
        >
          <ChevronUp size={16} />
        </button>
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          className="stepper-input"
          value={displayValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <button
          className="stepper-btn stepper-down"
          onClick={decrement}
          disabled={value <= min}
          type="button"
          aria-label={`Decrease ${label}`}
        >
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  );
}
