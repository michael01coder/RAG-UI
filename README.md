# Documind UI

Clean, layered React + TypeScript + Vite + Tailwind CSS v4 frontend for the **Documind** local RAG backend.

## Layered Scaffolding

```text
src/
├── config/          # Environment & endpoint constants (apiConfig.ts)
├── types/           # Domain & API TypeScript interfaces (document.ts, chat.ts)
├── api/             # HTTP client & backend endpoint wrappers (httpClient.ts, documentApi.ts, chatApi.ts)
├── services/        # Business/UI logic & state orchestration (documentService.ts, chatService.ts)
├── hooks/           # Custom React state hooks connecting services to UI (useDocuments.ts, useChat.ts)
├── components/      # Pure, reusable presentational UI components
│   ├── layout/      # Header & Sidebar shells
│   ├── documents/   # Upload modal/form & document list items
│   └── chat/        # Message bubbles, citation cards & prompt composer
├── pages/           # Top-level page compositions (ChatWorkspacePage.tsx, AuthPlaceholderPage.tsx)
├── App.tsx          # Root router/view switcher (ready for future Auth)
├── main.tsx         # Application entry point
└── index.css        # Tailwind CSS v4 import
```

## Quick Start

1. Ensure the Documind FastAPI backend (`http://127.0.0.1:8000`) and Ollama (`http://localhost:11434`) are running.
2. Install dependencies and start Vite:

```bash
npm install
npm run dev
```

3. Open `http://localhost:5173`.
