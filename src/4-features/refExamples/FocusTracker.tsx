import { useRef } from "react";

interface FocusData {
  focusCount: number;
  lastFocused: HTMLInputElement | null;
}

export function FocusTracker() {
  const firstRef = useRef<HTMLInputElement>(null);
  const secondRef = useRef<HTMLInputElement>(null);
  const focusDataRef = useRef<FocusData>({ focusCount: 0, lastFocused: null });

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    const prev = focusDataRef.current.lastFocused;
    const current = e.currentTarget;

    if (prev !== null && prev !== current) {
      focusDataRef.current.focusCount += 1;
      console.log(`Переходов фокуса: ${focusDataRef.current.focusCount}`);
    }

    focusDataRef.current.lastFocused = current;
  };

  return (
    <div>
      <h2>FocusTracker</h2>
      <input ref={firstRef} onFocus={handleFocus} placeholder="Первое поле" />
      <input ref={secondRef} onFocus={handleFocus} placeholder="Второе поле" />
      <button onClick={() => firstRef.current?.focus()}>
        Сфокусировать на первом
      </button>
    </div>
  );
}
