import React from 'react'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div style={{ padding: 24, border: '2px dashed #888', margin: 12 }}>
      <h2>Remote App — About</h2>
      <p>This whole page + route lives in remote-app and is exposed as remote_app/Routes.</p>
      <Link to="/">Back to Remote Home</Link>
    </div>
  )
}
