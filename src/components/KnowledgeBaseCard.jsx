import { useState } from "react";

export default function KnowledgeBaseCard({ title, description, createdOn }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3 hover:shadow-md hover:border-gray-300 transition-all">
      {/* Card header */}
      <div className="flex items-start justify-between">
        <h3 className="font-semibold text-gray-900 text-base">{title}</h3>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="text-gray-400 hover:text-gray-700 transition-colors p-0.5 rounded"
          >
            <DotsIcon />
          </button>
          {menuOpen && (
            <ContextMenu onClose={() => setMenuOpen(false)} />
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed flex-1">{description}</p>

      {/* Footer */}
      <div className="border-t border-gray-100 pt-3 mt-auto">
        <p className="text-xs text-gray-400">
          Created On: <span className="font-medium text-gray-600">{createdOn}</span>
        </p>
      </div>
    </div>
  );
}

function DotsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="3" r="1.2" fill="currentColor" />
      <circle cx="8" cy="8" r="1.2" fill="currentColor" />
      <circle cx="8" cy="13" r="1.2" fill="currentColor" />
    </svg>
  );
}

function ContextMenu({ onClose }) {
  const items = ["Edit", "Duplicate", "Delete"];

  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div className="absolute right-0 top-6 z-20 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1 overflow-hidden">
        {items.map((item) => (
          <button
            key={item}
            onClick={onClose}
            className={`w-full text-left px-3.5 py-2 text-sm hover:bg-gray-50 transition-colors ${
              item === "Delete" ? "text-red-500 hover:bg-red-50" : "text-gray-700"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}
