// Shim: re-export ReactDOM from window (exposed by shell SPA)
const D = window.__REACT_DOM__;
export default D;
export const { createPortal, flushSync, hydrate, render, unmountComponentAtNode, createRoot, hydrateRoot } = D;
