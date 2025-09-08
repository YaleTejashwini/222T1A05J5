import { useState } from "react";
import { isValidUrl } from "../lib/utils.js";

export default function UrlForm({ onCreate }) {
  const [url, setUrl] = useState("");
  const [custom, setCustom] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!isValidUrl(url)) { setError("Enter a valid http(s) URL."); return; }
    setBusy(true);
    try {
      await onCreate(url.trim(), custom.trim() || undefined);
      setUrl(""); setCustom("");
    } catch (err) {
      setError(err.message || "Failed to create.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{display:"grid", gap:12}}>
      <label>
        <div>Destination URL</div>
        <input className="input" placeholder="https://example.com/page"
               value={url} onChange={e=>setUrl(e.target.value)} />
      </label>
      <label>
        <div>Custom code (optional)</div>
        <input className="input" placeholder="e.g., launch-2025" value={custom}
               onChange={e=>setCustom(e.target.value)} />
      </label>
      {error && <div style={{color:"salmon"}}>{error}</div>}
      <div style={{display:"flex", gap:8, justifyContent:"flex-end"}}>
        <button className="button" disabled={busy}>{busy ? "Creating…" : "Shorten URL"}</button>
      </div>
    </form>
  );
}