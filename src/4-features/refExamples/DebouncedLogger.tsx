import { useRef } from "react";

export function DebouncedLogger() {
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
    }

    timeoutId.current = setTimeout(() => {
      console.log(e.target.value);
    }, 1000);
  };

  return (
    <div>
      <h2>DebouncedLogger</h2>
      <input onChange={handleChange} />
    </div>
  );
}
