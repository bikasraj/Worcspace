import { useState } from "react";
import KnowledgeBaseCard from "../components/KnowledgeBaseCard";

const DUMMY_CARDS = [
  { id: 1, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", createdOn: "14/07/2025" },
  { id: 2, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", createdOn: "14/07/2025" },
  { id: 3, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", createdOn: "14/07/2025" },
  { id: 4, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", createdOn: "14/07/2025" },
  { id: 5, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", createdOn: "14/07/2025" },
  { id: 6, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", createdOn: "14/07/2025" },
];

const ROWS_PER_PAGE_OPTIONS = [5, 10, 25, 50];

export default function KnowledgeBase({ onCreateNew }) {
  const [search, setSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = DUMMY_CARDS.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const paginated = filtered.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <div className="flex flex-col h-full px-8 py-6">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Knowledge Base</h1>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-white w-52">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <circle cx="6.5" cy="6.5" r="4.5" stroke="#9CA3AF" strokeWidth="1.3" />
              <path d="M10 10l3 3" stroke="#9CA3AF" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="text-sm text-gray-700 placeholder-gray-400 outline-none flex-1 bg-transparent"
            />
          </div>
          {/* Create New */}
          <button
            onClick={onCreateNew}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 2v10M2 7h10" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Create New
          </button>
        </div>
      </div>

      {/* Cards grid */}
      <div className="flex-1">
        {paginated.length > 0 ? (
          <div className="grid grid-cols-3 gap-4">
            {paginated.map((card) => (
              <KnowledgeBaseCard key={card.id} {...card} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>

      {/* Pagination footer */}
      <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
        <span className="font-medium">{filtered.length} rows</span>
        <div className="flex items-center gap-6">
          {/* Rows per page */}
          <div className="flex items-center gap-2">
            <span>Rows per page</span>
            <div className="relative">
              <select
                value={rowsPerPage}
                onChange={(e) => { setRowsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="appearance-none border border-gray-200 rounded-md pl-2.5 pr-6 py-1 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-indigo-400"
              >
                {ROWS_PER_PAGE_OPTIONS.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <svg className="absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* Page info */}
          <span>page {currentPage} of {totalPages}</span>

          {/* Page nav */}
          <div className="flex items-center gap-1">
            <PageBtn onClick={() => setCurrentPage(1)} disabled={currentPage === 1} label="«" />
            <PageBtn onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} label="‹" />
            <PageBtn onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} label="›" />
            <PageBtn onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} label="»" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PageBtn({ onClick, disabled, label }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-7 h-7 flex items-center justify-center border rounded text-sm transition-colors ${
        disabled
          ? "border-gray-200 text-gray-300 cursor-not-allowed"
          : "border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400"
      }`}
    >
      {label}
    </button>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect x="12" y="8" width="32" height="40" rx="4" stroke="#D1D5DB" strokeWidth="2" />
        <path d="M20 20h16M20 27h16M20 34h10" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
        <circle cx="44" cy="44" r="10" fill="#F9FAFB" stroke="#D1D5DB" strokeWidth="2" />
        <path d="M40 44h8M44 40v8" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <p className="mt-4 text-sm">No Knowledge Bases Found</p>
    </div>
  );
}
