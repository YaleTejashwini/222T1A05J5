import { useMemo, useState } from "react";
import { timeAgo } from "../lib/utils.js";

export default function UrlTable({ items, onCopy, onDelete }) {
  const [q, setQ] = useState("");
  const [sortBy, setSortBy] = useState("createdAt:desc");

  const data = useMemo(() => {
    let list = items.filter(
      (x) =>
        x.originalUrl.toLowerCase().includes(q.toLowerCase()) ||
        x.code.toLowerCase().includes(q.toLowerCase())
    );

    const [k, dir] = sortBy.split(":");
    list.sort((a, b) => {
      const va = a[k] ?? "";
      const vb = b[k] ?? "";
      if (k === "clicks") return (dir === "asc" ? 1 : -1) * (va - vb);
      return (dir === "asc" ? 1 : -1) * String(va).localeCompare(String(vb));
    });

    return list;
  }, [items, q, sortBy]);

  return (
    <div className="card">
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 12,
          alignItems: "center",
        }}
      >
        <input
          className="input"
          placeholder="Search by URL or code…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          className="input"
          style={{ maxWidth: 220 }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="createdAt:desc">Newest</option>
          <option value="createdAt:asc">Oldest</option>
          <option value="clicks:desc">Most clicks</option>
          <option value="clicks:asc">Least clicks</option>
          <option value="code:asc">Code A→Z</option>
          <option value="code:desc">Code Z→A</option>
        </select>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Short URL</th>
              <th>Destination</th>
              <th>Clicks</th>
              <th>Created</th>
              <th>Last Access</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr>
                <td colSpan="6" style={{ opacity: 0.7 }}>
                  No URLs yet.
                </td>
              </tr>
            )}
            {data.map((x) => (
              <tr key={x.code}>
                <td>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span className="badge">{x.code}</span>
                    {/* ✅ Fixed this line */}
                    <a
                      className="link"
                      href={x.shortUrl ?? `/${x.code}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {x.shortUrl}
                    </a>
                  </div>
                </td>
                <td
                  style={{
                    maxWidth: 420,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  <a
                    className="link"
                    href={x.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {x.originalUrl}
                  </a>
                </td>
                <td>{x.clicks}</td>
                <td title={x.createdAt}>{timeAgo(x.createdAt)}</td>
                <td>{x.lastAccessed ? timeAgo(x.lastAccessed) : "—"}</td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      className="button secondary"
                      onClick={() => onCopy(x.shortUrl)}
                    >
                      Copy
                    </button>
                    <button
                      className="button danger"
                      onClick={() => onDelete(x.code)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
