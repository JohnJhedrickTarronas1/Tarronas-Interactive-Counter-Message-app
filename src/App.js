import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <h1 className="title">React Counter App</h1>

      <div className="counter-card">
        <h2 className="count">Count: {count}</h2>

        <div className="buttons">
          <button onClick={increase}>Increase</button>
          <button onClick={decrease}>Decrease</button>
          <button onClick={reset}>Reset</button>
        </div>

        {count >= 5 && <h3 className="goal">Goal Reached!</h3>}
      </div>

      <div className="message-card">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <p className="live-message">
          Message: {message}
        </p>
      </div>
    </div>
  );
}

export default App;