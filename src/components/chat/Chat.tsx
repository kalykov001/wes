"use client";
import { useEffect, useState } from "react";
import scss from "./chat.module.scss";
interface IMassages {
  username: string;
  photo: string;
  message: string;
}
export default function Chat() {
  const [oneMessage, setOneMeassage] = useState<string>("");
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState<IMassages[]>([]);
  const initialConnect = () => {
    const ws = new WebSocket("wss://api-crud.elcho.dev");
    ws.onopen = () => {
      console.log("Server opened");
    };
    ws.onmessage = (event) => {
      console.log(JSON.parse(event.data));
      setMessage(JSON.parse(event.data));
    };
    ws.onerror = (error) => {
      console.log(error);
    };
    ws.onclose = () => {
      console.log("Server closed");
    };
    setSocket(ws);
  };
  const sendMessage = () => {
    const messageData = {
      event: "message",
      username: "Aslan",
      photo:
        "https://uww.org/static-assets/waf-images/b3/3c/41/1-1/00d3a7e8-0a67-46fd-b5fe-968bc7d40b5f-65kg-FS---Otoguro-Takuto--JPN--76.jpg?v=1.04",
      message: oneMessage,
    };
    socket?.send(JSON.stringify(messageData));
  };
  useEffect(() => {
    initialConnect();
  }, []);
  return (
    <div className={scss.container}>
      <div className={scss.inp_btn}>
        <input
          onChange={(e) => setOneMeassage(e.target.value)}
          type="text"
          placeholder="message"
        />
        <button onClick={sendMessage}>Save</button>
      </div>
      <div className={scss.list}>
        {message?.map((item, idx) => (
          <div key={idx} className={scss.card}>
            <img src={item.photo} alt={item.username} />
            <h3>{item.username}</h3>
            <p>{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
