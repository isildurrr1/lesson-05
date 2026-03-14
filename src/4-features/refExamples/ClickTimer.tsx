import { useRef } from "react";

interface ClickData {
  startTime: number | null;
  clickCount: number;
}

export function ClickTimer() {
  const clickDataRef = useRef<ClickData>({
    startTime: null,
    clickCount: 0,
  });

  const handleClick = () => {
    const now = Date.now();
    const data = clickDataRef.current;

    if (data.startTime === null) {
      data.startTime = now;
    }

    data.clickCount += 1;

    const elapsed = now - data.startTime;
    console.log(`Прошло времени: ${elapsed}ms | Кликов: ${data.clickCount}`);
  };

  return (
    <div>
      <h2>ClickTimer</h2>
      <button onClick={handleClick}>Кликни меня</button>
    </div>
  );
}
