import { useState } from 'react'
import { AuthPlaceholderPage } from './pages/AuthPlaceholderPage'
import { ChatWorkspacePage } from './pages/ChatWorkspacePage'

export function App() {
  const [view, setView] = useState<'workspace' | 'auth'>('workspace')

  if (view === 'auth') {
    return <AuthPlaceholderPage onBackToChat={() => setView('workspace')} />
  }

  return <ChatWorkspacePage onOpenAuthPreview={() => setView('auth')} />
}

export default App
