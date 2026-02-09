import React from 'react'

function Footer() {
  return (
    <footer className="py-6 text-center text-gray-500 border-t border-white/10">
      © {new Date().getFullYear()} Ajay Singh. All rights reserved.
    </footer>
  );
}


export default Footer