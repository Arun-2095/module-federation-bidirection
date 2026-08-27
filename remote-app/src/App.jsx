import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import RemoteRoutes from './routes.jsx'

// This lets you run the remote standalone (npm run dev on :5001) and see
// its routes directly, independent of the host.
export default function App() {
  return (
    <BrowserRouter>
      <RemoteRoutes />
    </BrowserRouter>
  )
}
