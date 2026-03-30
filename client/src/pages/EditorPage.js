import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import socket from "../socket";

function EditorPage() {
  const { roomId } = useParams();
  const [code, setCode] = useState("");

  useEffect(() => {
    socket.emit("join_room", roomId);

    socket.on("receive_code", (data) => {
      setCode(data);
    });

    return () => {
      socket.off("receive_code");
    };
  }, [roomId]);

  const handleChange = (e) => {
    const value = e.target.value;
    setCode(value);
    socket.emit("send_code", { room: roomId, code: value });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Room: {roomId}</h2>

      <textarea
        rows="15"
        cols="70"
        value={code}
        onChange={handleChange}
        placeholder="Start coding..."
      />
    </div>
  );
}

export default EditorPage;