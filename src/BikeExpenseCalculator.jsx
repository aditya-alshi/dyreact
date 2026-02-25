import React, { useState } from 'react';

// This is a Component (Must Know #1)
function BikeExpenseCalculator() {

  // This is State (Must Know #4)
  const [moneyLeft, setMoneyLeft] = useState(500); // Start with 500 rupees in pocket
  const [spentToday, setSpentToday] = useState("");

  // Function to handle buying petrol
  const buyPetrol = (amount) => {
    if (moneyLeft >= amount) {
      setMoneyLeft(moneyLeft - amount);
      setSpentToday(`Bought petrol for ₹${amount} at the pump near FC Road.`);
    } else {
      setSpentToday("Bro, no money left. Ask friends to pool for petrol!");
    }
  };

  // Function to handle shopping (clothes/beauty)
  const buyStuff = (item, price) => {
     if (moneyLeft >= price) {
      setMoneyLeft(moneyLeft - price);
      setSpentToday(`Scored ${item} at Phoenix Mall. Worth it!`);
    } else {
      setSpentToday(`Bhai, ${item} can wait. Save for next week's allowance.`);
    }
  };

  // This is JSX (Must Know #2) - It looks like HTML but it's JavaScript
  return (
    <div style={{ padding: '20px', border: '2px solid orange', borderRadius: '10px', margin: '10px' }}>
      <h2>🏍️ Pune Ka Paisa Tracker</h2>
      <p>Current Wallet: <strong>₹{moneyLeft}</strong></p>

      {/* This is Handling Events (Must Know #5) */}
      <button onClick={() => buyPetrol(100)}>
        ⛽ Buy Petrol (₹100) - Going to KP
      </button>

      <button onClick={() => buyStuff('Cool T-Shirt', 300)}>
        👕 Buy T-Shirt (₹300) - for College Fest
      </button>

      <button onClick={() => buyStuff('Hair Wax', 150)}>
        💇 Buy Wax (₹150) - Look Sharp
      </button>

      {/* Conditional Rendering (Bonus, but common sense) */}
      {spentToday && (
        <p style={{ backgroundColor: '#f0f0f0', padding: '10px', marginTop: '20px' }}>
          <strong>Update:</strong> {spentToday}
        </p>
      )}
    </div>
  );
}

export default BikeExpenseCalculator;