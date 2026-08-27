import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import { DummyProvider } from './DummyContext.jsx'
// EXPOSED as "remote_app/Routes".
// Written as relative paths so it works both:
//  - standalone, mounted at "/"
//  - embedded in the host under <Route path="/remote/*" element={<RemoteRoutes/>} />
//    (React Router v6 nested <Routes> automatically matches against the
//    remaining unmatched segment of the URL)
export default function RemoteRoutes() {
  return (
    <DummyProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </DummyProvider>
  )
}
