import React, { useState, useEffect } from "react";

function App() {
  const [attention, setAttention] = useState(70);
  const [distraction, setDistraction] = useState(30);
  const [sleepiness, setSleepiness] = useState(40);
  const [turn, setTurn] = useState(0);
  const [log, setLog] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [result, setResult] = useState("");

  // Clamp values between 0 and 100
  const clamp = (value) => Math.max(0, Math.min(100, value));

  const updateStats = (actionName, att, dist, sleep) => {
    setAttention((prev) => clamp(prev + att));
    setDistraction((prev) => clamp(prev + dist));
    setSleepiness((prev) => clamp(prev + sleep));

    setTurn((prevTurn) => {
      const newTurn = prevTurn + 1;

      setLog((prevLog) => [
        ...prevLog,
        `Turn ${newTurn}: ${actionName}`,
      ]);

      return newTurn;
    });
  };

  const actions = [
    {
      name: "Scroll Instagram",
      effect: () => updateStats("Scroll Instagram", -10, +15, +5),
    },
    {
      name: "Listen Seriously",
      effect: () => updateStats("Listen Seriously", +15, -10, -5),
    },
    {
      name: "Talk to Friend",
      effect: () => updateStats("Talk to Friend", -15, +20, 0),
    },
    {
      name: "Drink Water",
      effect: () => updateStats("Drink Water", +5, -5, -15),
    },
    {
      name: "Fake Note Taking",
      effect: () => updateStats("Fake Note Taking", +10, -5, 0),
    },
  ];

  // Game rules
  useEffect(() => {
    if (attention < 20) {
      setGameOver(true);
      setResult("❌ Teacher caught you! Viva time.");
    } else if (sleepiness > 90) {
      setGameOver(true);
      setResult("😴 You fell asleep. Entire class laughing.");
    } else if (turn >= 10) {
      setGameOver(true);
      setResult("🏆 You survived the lecture. Legend.");
    }
  }, [attention, sleepiness, turn]);

  const restart = () => {
    setAttention(70);
    setDistraction(30);
    setSleepiness(40);
    setTurn(0);
    setLog([]);
    setGameOver(false);
    setResult("");
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🎯 Last Bench Survival</h1>

      <StatBar label="Attention" value={attention} />
      <StatBar label="Distraction" value={distraction} />
      <StatBar label="Sleepiness" value={sleepiness} />

      <p>Turn: {turn}/10</p>

      {!gameOver && (
        <div>
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={action.effect}
              style={{ margin: "5px", padding: "8px 12px" }}
            >
              {action.name}
            </button>
          ))}
        </div>
      )}

      {gameOver && (
        <div>
          <h2>{result}</h2>
          <button onClick={restart}>Restart</button>
        </div>
      )}

      {log.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>📜 Action Log</h3>
          {log.map((item, index) => (
            <p key={index}>{item}</p>
          ))}
        </div>
      )}
      <hr />
    </div>
  );
}

function StatBar({ label, value }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <strong>{label}: </strong> {value}
    </div>
  );
}

export default App;
