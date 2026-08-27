import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ThemeContext from 'host_app/ThemeContext'
import DummyContext from '../DummyContext.jsx'

export default function Home() {
  var { Dtheme, DtoggleTheme } = useContext(DummyContext)
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div style={{ padding: 24, border: '2px dashed #888', margin: 12 }}>
      <h2>Remote App — Home</h2>
      <p>
        <Link to="about">Go to Remote About {Dtheme}</Link>
      </p>
      <div>
        <p>
          Reading the host's theme via <code>host_app/ThemeContext</code>: <strong>{theme}</strong>
        </p>
        <button onClick={toggleTheme}>Toggle host theme from remote</button>
      </div>
    </div>
  )
}
