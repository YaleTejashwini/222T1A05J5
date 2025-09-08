import { NavLink } from "react-router-dom";
import RoutesDef from "./routes.jsx";

export default function App() {
  return (
    <>
      <header className="container">
        <div className="card" style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M7 12a5 5 0 0 1 5-5h3" stroke="#8eb6ff" strokeWidth="2" strokeLinecap="round"/>
              <path d="M17 12a5 5 0 0 1-5 5H9" stroke="#8eb6ff" strokeWidth="2" strokeLinecap="round"/>
              <path d="M8 12h8" stroke="#8eb6ff" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h1 style={{margin:0}}>AffordMed — URL Shortener</h1>
          </div>
          <nav>
            <NavLink to="/" end className={({isActive})=> isActive ? "active" : ""}>Create</NavLink>
            <NavLink to="/stats" className={({isActive})=> isActive ? "active" : ""}>Statistics</NavLink>
            <a href="https://example.com" target="_blank" rel="noreferrer">Docs</a>
          </nav>
        </div>
      </header>
      <main className="container">
        <RoutesDef />
      </main>
      <footer className="container" style={{opacity:.7}}>
        <div className="card">
          <small>Local-only demo. Redirects and stats are persisted in your browser (localStorage).</small>
        </div>
      </footer>
    </>
  );
}