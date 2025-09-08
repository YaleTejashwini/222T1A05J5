import { useParams } from "react-router-dom";
import { useEffect } from "react";
import * as db from "../urlshortener/storage";

export default function Redirector() {
  const { code } = useParams();

  useEffect(() => {
    const entry = db.getByCode(code);
    if (entry) {
      db.upsert({ ...entry, clicks: entry.clicks + 1, lastAccessed: new Date().toISOString() });
      window.location.href = entry.originalUrl;
    } else {
      alert("Short URL not found!");
    }
  }, [code]);

  return <p>Redirecting...</p>;
}