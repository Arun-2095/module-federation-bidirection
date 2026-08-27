import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { registerRemotes, loadRemote } from '@module-federation/runtime'
import { ThemeProvider } from './ThemeContext.jsx'
import Home from './pages/Home.jsx'

let remoteRegistered = false

// Runtime registration of the REMOTE — only happens here, lazily.
// remote_app's URL is nowhere in host-app's vite.config.js at build time;
// it could just as easily come from an env var, a feature flag, or a
// remote-config service fetched over the network.
function ensureRemoteRegistered() {
  if (remoteRegistered) return
  registerRemotes([
    {
      name: 'remote_app',
      entry: 'http://localhost:5001/remoteEntry.js',
      type: 'module',
    },
  ])
  remoteRegistered = true
}

ensureRemoteRegistered()

// React.lazy expects a promise resolving to { default: Component }.
// loadRemote() resolves the federated module namespace, which has that shape
// since remote-app does `export default function RemoteRoutes() {...}`.
const RemoteRoutes = lazy(() => loadRemote('remote_app/Routes'))

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #ccc' }}>
          <Link to="/">Host Home</Link>
          <Link to="/remote">Remote Home</Link>
          <Link to="/remote/about">Remote About</Link>
        </nav>

        <Suspense fallback={<div style={{ padding: 24 }}>Loading remote…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/remote/*" element={<RemoteRoutes />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  )
}
