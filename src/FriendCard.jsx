import React from 'react';

// This component receives 'props' (Must Know #3)
function FriendCard(props) {
  // Props are like arguments to a function. They come from the parent.
  const { name, mood, isBunker } = props;

  return (
    <div style={{
      border: '1px solid blue',
      padding: '10px',
      margin: '10px',
      backgroundColor: isBunker ? '#e6f7ff' : '#fff0f0' // Light blue for bunkers
    }}>
      <h3>{name}</h3>
      <p>Mood: {mood}</p>
      {/* Using props to change behavior */}
      <p>{isBunker ? '✅ Ready to bunk!' : '📚 Going to class...'}</p>
      <button>{isBunker ? 'Message on WhatsApp' : 'Ask for notes'}</button>
    </div>
  );
}

export default FriendCard;