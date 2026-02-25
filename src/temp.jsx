import React, { useState, useEffect } from "react";

function Apple() {
  const [cgpa, setCgpa] = useState("");
  const [bike, setBike] = useState("");
  const [money, setMoney] = useState("");
  const [socialHours, setSocialHours] = useState("");
  const [sleepHours, setSleepHours] = useState("");
  const [future, setFuture] = useState(null);
  const [history, setHistory] = useState([]);

  const generateFuture = () => {
    const version = createFuture();
    setFuture(version);
    setHistory((prev) => [...prev, version.title]);
  };

  const createFuture = () => {
    let career;
    let wealth;
    let lifestyle;

    if (cgpa >= 8 && socialHours < 3) {
      career = "Tech Founder in Pune";
      wealth = "₹3.2 Cr Net Worth";
    } else if (socialHours > 5) {
      career = "Full-time Content Creator";
      wealth = "₹80L Brand Deals";
    } else {
      career = "Corporate Warrior";
      wealth = "₹24 LPA Job";
    }

    if (sleepHours < 5) {
      lifestyle = "Runs on caffeine. Slightly dangerous.";
    } else if (sleepHours > 8) {
      lifestyle = "Balanced. Calm. Mentally stable.";
    } else {
      lifestyle = "Functioning adult. Sometimes chaotic.";
    }

    return {
      title: `Future You (2032)`,
      career,
      wealth,
      lifestyle,
      bikeStatus:
        money > 200000
          ? "Upgraded to a superbike."
          : "Still riding the same loyal bike 🏍️",
    };
  };

  useEffect(() => {
    if (money > 500000) {
      console.log("Rich mode activated 💰");
    }
  }, [money]);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🔮 Alternate Reality You</h1>

      <div>
        <input
          type="number"
          placeholder="Current CGPA"
          value={cgpa}
          onChange={(e) => setCgpa(Number(e.target.value))}
        />

        <input
          type="text"
          placeholder="Bike Model"
          value={bike}
          onChange={(e) => setBike(e.target.value)}
        />

        <input
          type="number"
          placeholder="Money in Bank (₹)"
          value={money}
          onChange={(e) => setMoney(Number(e.target.value))}
        />

        <input
          type="number"
          placeholder="Social Media Hours / day"
          value={socialHours}
          onChange={(e) => setSocialHours(Number(e.target.value))}
        />

        <input
          type="number"
          placeholder="Sleep Hours / day"
          value={sleepHours}
          onChange={(e) => setSleepHours(Number(e.target.value))}
        />

        <button onClick={generateFuture}>
          Generate 2032 Version 🚀
        </button>
      </div>

      {/* Conditional Rendering */}
      {future && <FutureCard data={future} bike={bike} />}

      {/* History using .map() */}
      {history.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>🕒 Past Futures Generated</h3>
          {history.map((item, index) => (
            <p key={index}>{index + 1}. {item}</p>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================== PROPS COMPONENT ================== */

function FutureCard({ data, bike }) {
  return (
    <div style={{ marginTop: "20px", border: "1px solid black", padding: "15px" }}>
      <h2>{data.title}</h2>
      <p>💼 Career: {data.career}</p>
      <p>💰 Wealth: {data.wealth}</p>
      <p>🏍️ Bike: {data.bikeStatus} (Current: {bike})</p>
      <p>🧠 Lifestyle: {data.lifestyle}</p>
    </div>
  );
}

export default Apple;
