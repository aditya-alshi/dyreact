import React from 'react';
import FriendCard from './FriendCard'; // Using the component above

function FriendList() {

  // Real-world data: An array of friends from your life
  const puneFriends = [
    { id: 1, name: "Raj (Bike Wala)", mood: "Hungry", isBunker: true },
    { id: 2, name: "Priya (Class Rep)", mood: "Stressed about exams", isBunker: false },
    { id: 3, name: "Amit (FC Road Gang)", mood: "Always down for chai", isBunker: true },
    { id: 4, name: "Neha (Tuition Buddy)", mood: "Shopping mode", isBunker: false }
  ];

  // This is JSX with a list
  return (
    <div style={{ padding: '20px', border: '2px solid blue', borderRadius: '10px', margin: '10px' }}>
      <h2>👥 My Pune Circle</h2>
      <p>College friends, Tuition friends, and the FC Road Gang.</p>

      {/* Mapping through data to create components (Standard React Pattern) */}
      {puneFriends.map((friend) => (
        // Passing data to FriendCard via PROPS (Must Know #3)
        <FriendCard
          key={friend.id} // Special React requirement for lists
          name={friend.name}
          mood={friend.mood}
          isBunker={friend.isBunker}
        />
      ))}
    </div>
  );
}

export default FriendList;