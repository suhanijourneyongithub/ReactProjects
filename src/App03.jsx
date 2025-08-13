import { useState } from "react";
import "./App03.css";

function App03() {
  const [name, setName] = useState("");
  const [avatarColor, setAvatarColor] = useState("");
  const [avatarLetter, setAvatarLetter] = useState("");

  const generateAvatar = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      alert("Please enter your name");
      return;
    }

    // Generate random color
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;

    // First letter of name (uppercase)
    const firstLetter = name.trim().charAt(0).toUpperCase();

    setAvatarColor(randomColor);
    setAvatarLetter(firstLetter);
  };

  return (
    <div className="app">
      <h1>Avatar Generator</h1>
      <form onSubmit={generateAvatar}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Generate Avatar</button>
      </form>

      {avatarLetter && (
        <div className="avatar" style={{ backgroundColor: avatarColor, width: "100px", height: "100px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", color: "white", fontSize: "40px", fontWeight: "bold", marginTop: "20px" }} >
          {avatarLetter}
        </div>
      )}
    </div>
  );
}

export default App03;
