import React from 'react'

export default function EmojiRain({ emoji = '🎉', count = 25 }) {
  return (
    <div className="emoji-rain pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="emoji-drop"
          style={{
            left: Math.random() * 100 + '%',
            animationDuration: 2 + Math.random() * 3 + 's',
            animationDelay: Math.random() * 2 + 's',
            fontSize: 20 + Math.random() * 30 + 'px',
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  )
}
