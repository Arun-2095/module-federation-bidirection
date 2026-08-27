import React, { useContext } from 'react'
import ThemeContext from '../ThemeContext.jsx'

export default function Home() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div style={{ padding: 24 }}>
      <h1>Host App</h1>
      <p>
        Current theme: <strong>{theme}</strong>
      </p>
      <button onClick={toggleTheme}>Toggle theme</button>
      <p>
        This context is defined here and exposed to the remote as{' '}
        <code>host_app/ThemeContext</code>.
      </p>
    </div>
  )
}
