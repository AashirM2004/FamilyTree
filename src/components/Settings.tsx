import React from "react";

interface SettingsProps {
  onClick?: () => void;
}

export default function Settings({ onClick }: SettingsProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-4 right-4 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full flex items-center justify-center w-12 h-12 shadow-lg"
      title="Settings"
    >
      {/* Horizontal three dots with spacing */}
      <div className="flex flex-row space-x-0.5">
        <span className="w-2 h-2 bg-white rounded-full"></span>
        <span className="w-2 h-2 bg-white rounded-full"></span>
        <span className="w-2 h-2 bg-white rounded-full"></span>
      </div>
    </button>
  );
}
