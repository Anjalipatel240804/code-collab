import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [room, setRoom] = useState("");
  const navigate = useNavigate();

  const joinRoom = () => {
    if (room !== "") {
      navigate(`/editor/${room}`);
    }
  };

  return (
  <div style={{ marginTop: "100px" }}>
    <h1>CodeCollab 💻</h1>

    <input
      placeholder="Enter Room ID"
      value={room}
      onChange={(e) => setRoom(e.target.value)}
      style={{ padding: "10px", fontSize: "16px" }}
    />

    <br /><br />

    <button 
      onClick={joinRoom}
      style={{
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer"
      }}
    >
      Join Room
    </button>
  </div>
);
}

export default Home;