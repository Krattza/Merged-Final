// Modal.jsx
import React from "react";

const DialogueBoxModal = ({ children, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black text-white flex items-center justify-center backdrop-blur-sm bg-opacity-50 z-50">
      <div className="p-6 rounded-2xl min-w-[300px] relative">
        {/* //reoved bgs */}
        {/* Close Button */}
        <button
          onClick={onClose}
          className=" absolutes top-20 right-16 text-xl font-bold"
        >
          ×
        </button>

        {children}
      </div>
    </div>
  );
};

export default DialogueBoxModal;