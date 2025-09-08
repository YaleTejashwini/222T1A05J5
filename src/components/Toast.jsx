import { useEffect, useState } from "react";

export default function Toast({ message, type="info", duration=2500, onClose }) {
  const [open, setOpen] = useState(Boolean(message));
  useEffect(() => {
    if (!message) return;
    setOpen(true);
    const t = setTimeout(() => { setOpen(false); onClose?.(); }, duration);
    return () => clearTimeout(t);
  }, [message, duration, onClose]);
  if (!open || !message) return null;
  const bg = type === "error" ? "var(--danger)" : "var(--accent)";
  return (
    <div style={{
      position:"fixed", right:16, bottom:16, background:bg, color:"#fff",
      padding:"12px 16px", borderRadius:12, boxShadow:"0 10px 30px rgba(0,0,0,.3)", zIndex:50
    }}>
      {message}
    </div>
  );
}