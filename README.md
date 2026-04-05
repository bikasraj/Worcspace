# Knowledge Base App — React Assignment

A pixel-accurate React implementation of the provided Figma design for a Knowledge Base UI.

## Tech Stack
- **React 18** — functional components + hooks
- **Vite** — build tooling & dev server
- **Tailwind CSS** — utility-first styling

## Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation bar (#1E1B4B dark navy)
│   ├── Sidebar.jsx         # Left sidebar with nav sections & icons
│   └── KnowledgeBaseCard.jsx  # Individual card with 3-dot context menu
├── pages/
│   └── KnowledgeBase.jsx   # Main page (grid, search, pagination)
├── App.jsx                 # Root — layout + Create New modal/drawer
├── main.jsx                # ReactDOM entry point
└── index.css               # Tailwind directives + base styles
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Features Implemented

### Screen 1 — Knowledge Base Home
- ✅ Dark navy navbar (#1E1B4B) with logo, workspace selector, search bar, bell icon, user avatar
- ✅ Left sidebar with MY PROJECTS, ORCHESTRATOR, ADMIN sections + custom SVG icons
- ✅ Active state on "Knowledge Base" (indigo left-border highlight)
- ✅ 3-column responsive card grid
- ✅ Each card: title, description, "Created On" date, 3-dot context menu (Edit / Duplicate / Delete)
- ✅ Live search filtering across cards
- ✅ Pagination: rows count, rows-per-page selector (5/10/25/50), page navigation (««‹›»»)
- ✅ Empty state when no results match the search

### Screen 2 — Create New Modal (Right-side Drawer)
- ✅ Slide-in right drawer with dark overlay
- ✅ Title: "Create New Knowledge Base" + subtitle
- ✅ Close button (X) — closes drawer
- ✅ Name field (required, marked with *)
- ✅ Description textarea
- ✅ Vector Store dropdown (Qdrant, Pinecone, Weaviate, Chroma)
- ✅ LLM Embedding Model dropdown (ada-002, text-embedding-3-small/large)
- ✅ Create button (#4F46E5 indigo) with validation
- ✅ Click outside overlay to dismiss

## Color System
| Token | Hex |
|---|---|
| Primary (indigo) | `#4F46E5` |
| Secondary (navy) | `#1E1B4B` |
| Sidebar active bg | `#EEF2FF` |
| Card border | `#E5E7EB` |
| Body text | `#111827` |
| Muted text | `#6B7280` |

## Component Architecture

| Component | Responsibility |
|---|---|
| `<App>` | Root layout, modal open/close state |
| `<Navbar>` | Top bar — static, no props |
| `<Sidebar>` | Navigation links (static per spec) |
| `<KnowledgeBase>` | Page — owns search, pagination, calls `onCreateNew` |
| `<KnowledgeBaseCard>` | Card display + 3-dot menu state |
| `CreateModal` (inline in App) | Drawer form — owns form state |
