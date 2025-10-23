
import React from "react";

export default function Footer({ onReset }) {
 return (
   <footer className="mt-4 text-center">
     <button onClick={onReset} className="btn btn-danger btn-sm">Reset 🔁</button>
     <p className="mt-2 text-muted" style={{ fontSize: '0.8rem' }}>Made with ❤️ using React State Management</p>
   </footer>
 );
}