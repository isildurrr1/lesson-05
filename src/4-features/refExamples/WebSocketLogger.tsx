import { useEffect, useRef } from "react";

const WS_URL = "wss://echo.websocket.org";

export function WebSocketLogger() {
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket(WS_URL);
    socketRef.current = socket;

    socket.onmessage = (event) => {
      console.log("Получено сообщение:", event.data);
    };

    return () => {
      socketRef.current?.close();
    };
  }, []);

  const sendMessage = () => {
    socketRef.current?.send("Привет, WebSocket!");
  };

  return (
    <div>
      <h2>WebSocketLogger</h2>
      <button onClick={sendMessage}>Отправить сообщение</button>
    </div>
  );
}
