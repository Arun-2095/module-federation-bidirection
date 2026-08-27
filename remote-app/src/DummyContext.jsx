import React, { createContext, useMemo, useState } from 'react'

// EXPOSED as "host_app/ThemeContext".
export const DummyContext = createContext({
    Dtheme: 'light',
    DtoggleTheme: () => { },
})

export function DummyProvider({ children }) {
    const [theme, setTheme] = useState('light')

    const value = useMemo(
        () => ({
            Dtheme: theme,
            DtoggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
        }),
        [theme]
    )

    return <DummyContext.Provider value={value}>{children}</DummyContext.Provider>
}

export default DummyContext
