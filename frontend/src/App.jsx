import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import SLADashboard from './components/dashboard/SLADashboard'
import AdvancedAnalytics from './components/dashboard/AdvancedAnalytics'
import DevStudioShell from './components/studio/DevStudioShell'
import UserPortalHome from './components/portal/UserPortalHome'
import ManagerPerformanceHub from './components/portal/ManagerPerformanceHub'
import CaseView from './components/portal/CaseView'
import AdminConsole from './components/studio/AdminConsole'
import './App.css'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30000, retry: 1 } }
})

const App = () => {
  const [view, setView] = useState('home');
  const [selectedCaseId, setSelectedCaseId] = useState(null);

  const handleCaseSelect = (caseId) => {
    setSelectedCaseId(caseId);
    setView('case');
  };

  const NavItem = ({ id, label, icon, active, onClick }) => (
    <button 
      onClick={() => onClick(id)}
      className={`flex items-center space-x-3 w-full p-4 transition-all duration-300 ${
        active 
          ? 'bg-premium-accent/20 border-r-4 border-premium-accent text-premium-accent' 
          : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  );

  const Sidebar = () => (
    <aside className="w-64 glass border-r border-premium-border flex flex-col h-full sticky top-0">
      <div className="p-6 mb-8 border-b border-premium-border/50">
        <h2 className="text-2xl font-bold text-gradient">PegaLike</h2>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">BPM Platform v2.0</p>
      </div>
      
      <nav className="flex-1 space-y-1">
        <NavItem id="home" label="Dashboard" icon="🏠" active={view === 'home'} onClick={setView} />
        <NavItem id="studio" label="Designer Studio" icon="🛠️" active={view === 'studio'} onClick={setView} />
        <NavItem id="portal" label="Case Worker Portal" icon="💼" active={view === 'portal'} onClick={setView} />
        <NavItem id="manager" label="Performance Hub" icon="📈" active={view === 'manager'} onClick={setView} />
        <NavItem id="dashboard" label="SLA Analytics" icon="📊" active={view === 'dashboard'} onClick={setView} />
        <NavItem id="analytics-adv" label="Advanced Insights" icon="🧠" active={view === 'analytics-adv'} onClick={setView} />
      </nav>

      <div className="p-6 border-t border-premium-border/50 mt-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-premium-gradient p-[2px]">
            <div className="w-full h-full rounded-full bg-premium-dark flex items-center justify-center text-xs font-bold text-white">DR</div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Developer</p>
            <p className="text-[10px] text-slate-500">System Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen w-screen bg-premium-dark overflow-hidden font-sans">
      {!['home', 'studio', 'portal', 'manager', 'case'].includes(view) && <Sidebar />}
      
      <main className={`flex-1 overflow-y-auto ${view === 'home' ? 'bg-premium-dark' : 'bg-premium-surface/30'}`}>
        {view === 'home' ? (
          // Home View Logic (stays the same)
          <div className="min-h-screen relative flex flex-col items-center justify-center p-8 overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-premium-accent/20 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>

            <header className="mb-16 text-center z-10">
              <div className="inline-block px-4 py-1.5 mb-6 glass rounded-full border border-premium-accent/30">
                <span className="text-xs font-bold text-premium-accent tracking-widest uppercase">The Future of BPM is here</span>
              </div>
              <h1 className="text-7xl font-black mb-6 tracking-tight">
                <span className="text-white">AntiGravity</span> <br/>
                <span className="text-gradient">BPM Platform</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                Elevate your enterprise process orchestration with high-fidelity design and cognitive automation.
              </p>
            </header>
            
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full z-10">
              <div 
                className="premium-card p-10 group cursor-pointer"
                onClick={() => setView('studio')}
              >
                <div className="w-16 h-16 bg-premium-accent/10 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">🛠️</div>
                <h2 className="text-3xl font-bold mb-3">Designer Studio</h2>
                <p className="text-slate-400 text-lg leading-relaxed">Visually model complex case life-cycles and automate business logic with ease.</p>
                <div className="mt-8 flex items-center text-premium-accent font-bold group-hover:translate-x-2 transition-transform">
                  Launch Studio <span className="ml-2">→</span>
                </div>
              </div>

              <div 
                className="premium-card p-10 group cursor-pointer"
                onClick={() => setView('portal')}
              >
                <div className="w-16 h-16 bg-premium-blue/10 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">💼</div>
                <h2 className="text-3xl font-bold mb-3">Case Worker Portal</h2>
                <p className="text-slate-400 text-lg leading-relaxed">Seamlessly process worklists, collaborate on cases, and drive business outcomes.</p>
                <div className="mt-8 flex items-center text-premium-accent font-bold group-hover:translate-x-2 transition-transform">
                  Enter Portal <span className="ml-2">→</span>
                </div>
              </div>
            </section>

            <footer className="mt-20 text-slate-500 text-sm flex items-center space-x-4 opacity-50 z-10">
              <span>Powered by Java 21</span>
              <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
              <span>Next.js 15</span>
              <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
              <span>React 19</span>
            </footer>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            {/* Show Header only for standard dashboard views, not for Studio/Portal/Manager */}
            {['dashboard', 'analytics-adv'].includes(view) && (
              <header className="p-8 pb-0 flex items-center justify-between">
                <div>
                  <h1 className="text-4xl font-black text-white capitalize">
                    {view.replace('-', ' ')}
                  </h1>
                  <p className="text-slate-500 mt-1 capitalize">Management / {view}</p>
                </div>
                <div className="flex space-x-4">
                   <button className="px-5 py-2 glass rounded-lg text-sm font-bold text-white hover:bg-white/10 transition-colors">Documentation</button>
                   <button className="px-5 py-2 bg-premium-accent rounded-lg text-sm font-bold text-white hover:bg-premium-accent-hover transition-colors shadow-lg shadow-premium-accent/20">System Status</button>
                </div>
              </header>
            )}

            <div className={`flex-1 min-h-0 ${['dashboard', 'analytics-adv'].includes(view) ? 'p-8' : ''}`}>
              {view === 'dashboard' ? (
                <SLADashboard />
              ) : view === 'analytics-adv' ? (
                <AdvancedAnalytics />
              ) : view === 'studio' ? (
                <DevStudioShell />
              ) : view === 'portal' ? (
                <UserPortalHome onCaseSelect={handleCaseSelect} />
              ) : view === 'manager' ? (
                <ManagerPerformanceHub />
              ) : view === 'case' ? (
                <CaseView caseId={selectedCaseId} onBack={() => setView('portal')} />
              ) : null}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App

/**
 * Router-based App wrapper with QueryClient provider.
 * Wraps the existing state-based App with React Router for full routing support.
 */
export const AppWithRouter = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/studio/*" element={<DevStudioShell />} />
        <Route path="/portal/*" element={<UserPortalHome onCaseSelect={() => {}} />} />
        <Route path="/portal/cases/:caseId" element={<CaseView />} />
        <Route path="/manager" element={<ManagerPerformanceHub />} />
        <Route path="/dashboard/sla" element={<SLADashboard />} />
        <Route path="/dashboard/analytics" element={<AdvancedAnalytics />} />
        <Route path="/admin" element={<AdminConsole />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </QueryClientProvider>
)
