import React from 'react'
import * as ReactDOM from 'react-dom'
import { createRoot } from 'react-dom/client'
import * as jsxRuntime from 'react/jsx-runtime'
import * as ReactRouterDOM from 'react-router-dom'
import App from './App.jsx'
import { injectThemeVars } from './core/theme.js'
import { exposeShellApi } from './core/shellApi.js'

// Expose shared libs on window for module frontends
window.__REACT__ = React
window.__REACT_DOM__ = ReactDOM
window.__REACT_JSX_RUNTIME__ = jsxRuntime
window.__REACT_ROUTER_DOM__ = ReactRouterDOM

// Inject CSS custom properties and shell API
injectThemeVars()
exposeShellApi()

createRoot(document.getElementById('root')).render(<App />)
