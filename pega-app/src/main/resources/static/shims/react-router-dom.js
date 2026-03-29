// Shim: re-export react-router-dom from window (exposed by shell SPA)
const RR = window.__REACT_ROUTER_DOM__;
export default RR;
export const {
  BrowserRouter, HashRouter, Link, NavLink, Navigate, Outlet, Route, Routes,
  useHref, useInRouterContext, useLinkClickHandler, useLocation, useMatch,
  useNavigate, useNavigationType, useOutlet, useOutletContext, useParams,
  useResolvedPath, useRoutes, useSearchParams, createBrowserRouter,
  createHashRouter, createMemoryRouter, createRoutesFromElements,
  RouterProvider, matchPath, matchRoutes, generatePath, resolvePath,
  createSearchParams, useBlocker, useLoaderData, useActionData
} = RR;
