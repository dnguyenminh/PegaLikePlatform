// Shim: re-export jsx-runtime from window (exposed by shell SPA)
const J = window.__REACT_JSX_RUNTIME__;
export const { jsx, jsxs, Fragment, jsxDEV } = J;
