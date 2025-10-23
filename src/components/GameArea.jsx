import React, { useState } from "react";

export default function GameArea({ onClick, isEvasive, teleportMode }) {
 const [position, setPosition] = useState({ top: "50%", left: "50%" });
 const [visible, setVisible] = useState(true);

 
const playSound = () => {
  const audio = new Audio('/public/Audio/button-press-382713 (1).mp3')

  audio.play();
};
 const getRandomPosition = () => {
   const top = Math.floor(Math.random() * 70) + 10;
   const left = Math.floor(Math.random() * 70) + 10;
   return { top: `${top}%`, left: `${left}%` };
 };

 const handleClick = () => {
   if (!visible) return;
   playSound();
   onClick();

   if (teleportMode) {
     setVisible(false);
     const delay = Math.random() * 1000 + 500;
     setTimeout(() => {
       setPosition(getRandomPosition());
       setVisible(true);
     }, delay);
   } else {
     setPosition(getRandomPosition());
   }
 };

 const handleHover = () => {
   if (isEvasive && visible) setPosition(getRandomPosition());
 };

 return (
   <div className="position-relative w-100" style={{ height: '60vh' }}>
     {visible && (
       <button
         onClick={handleClick}
         onMouseEnter={handleHover}
         style={{
           position: 'absolute',
           top: position.top,
           left: position.left,
           transform: 'translate(-50%, -50%)',
           transition: 'top 0.3s ease, left 0.3s ease',
         }}
         className={`btn ${isEvasive ? 'btn-danger' : 'btn-warning'} btn-lg`}
       >
         💰 Click Me!
       </button>
     )}
   </div>
 );
}

