import { useState, useEffect, useRef } from "react";

export function PreviousInput() {
  const [current, setCurrent] = useState("");
  const previousRef = useRef("");

  useEffect(() => {
    previousRef.current = current;
  }, [current]);

  return (
    <div>
      <h2>PreviousInput</h2>
      <input value={current} onChange={(e) => setCurrent(e.target.value)} />
      <p>Предыдущее значение: {previousRef.current}</p>
    </div>
  );
}
