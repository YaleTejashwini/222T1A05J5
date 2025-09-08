import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { registerHit } from "../lib/shortener.js";

export default function Redirect() {
  const { code } = useParams();
  const [status, setStatus] = useState("loading");

  useEffect(()=>{
    const item = registerHit(code);
    if (item?.originalUrl) {
      // Delay to show a tiny status and then redirect
      setTimeout(()=> window.location.replace(item.originalUrl), 350);
      setStatus("ok");
    } else {
      setStatus("notfound");
    }
  }, [code]);

  if (status === "loading") {
    return <div className="card">Resolving <b>/{code}</b>…</div>;
  }
  if (status === "ok") {
    return <div className="card">Redirecting to the destination for <b>/{code}</b>…</div>;
  }
  return (
    <div className="card">
      <h3>Short code not found</h3>
      <p>No entry exists for <b>/{code}</b>.</p>
      <Link className="button" to="/">Create one</Link>
    </div>
  );
}