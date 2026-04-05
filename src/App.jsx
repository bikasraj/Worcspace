import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import KnowledgeBase from "./pages/KnowledgeBase";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans overflow-hidden">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <KnowledgeBase onCreateNew={() => setIsModalOpen(true)} />
        </main>
      </div>

      {/* Right-side slide-in drawer */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Dark overlay */}
          <div
            className="flex-1 bg-black/40"
            onClick={() => setIsModalOpen(false)}
          />
          {/* Drawer */}
          <CreateModal onClose={() => setIsModalOpen(false)} />
        </div>
      )}
    </div>
  );
}

function CreateModal({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    vectorStore: "Qdrant",
    embeddingModel: "text-embedding-ada-002",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name.trim()) {
      alert("Name is required.");
      return;
    }
    alert(`Knowledge Base "${form.name}" created!`);
    onClose();
  };

  return (
    <div className="w-[480px] bg-white h-full shadow-2xl flex flex-col">
      {/* Header */}
      <div className="px-8 pt-8 pb-5 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Create New Knowledge Base
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors mt-0.5"
          >
            <XIcon />
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 px-8 py-6 space-y-6 overflow-y-auto">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Name (Cannot be edited later)
            <span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Description
          </label>
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        {/* Vector Store */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Vector Store<span className="text-red-500 ml-0.5">*</span>
          </label>
          <div className="relative">
            <select
              name="vectorStore"
              value={form.vectorStore}
              onChange={handleChange}
              className="w-full appearance-none border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition pr-8"
            >
              <option>Qdrant</option>
              <option>Pinecone</option>
              <option>Weaviate</option>
              <option>Chroma</option>
            </select>
            <ChevronIcon className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
          </div>
        </div>

        {/* LLM Embedding Model */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            LLM Embedding Model<span className="text-red-500 ml-0.5">*</span>
          </label>
          <div className="relative">
            <select
              name="embeddingModel"
              value={form.embeddingModel}
              onChange={handleChange}
              className="w-full appearance-none border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition pr-8"
            >
              <option>text-embedding-ada-002</option>
              <option>text-embedding-3-small</option>
              <option>text-embedding-3-large</option>
            </select>
            <ChevronIcon className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-8 py-5 border-t border-gray-100 flex justify-end">
        <button
          onClick={handleSubmit}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
        >
          Create
        </button>
      </div>
    </div>
  );
}

function XIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
