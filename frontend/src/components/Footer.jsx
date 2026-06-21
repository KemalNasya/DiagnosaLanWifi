import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#E0E8EA] py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm text-gray-text">
          &copy; {new Date().getFullYear()} NetDiagnose System
        </p>
        <p className="text-xs text-gray-text/80 mt-1">
          Troubleshooting Kerusakan Jaringan LAN & Wi-Fi menggunakan Metode Forward Chaining.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
