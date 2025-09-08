export default function ConfirmDialog({open, title, body, onCancel, onConfirm}) {
  if (!open) return null;
  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,.5)",
      display:"grid", placeItems:"center", zIndex:40
    }}>
      <div className="card" style={{maxWidth:460}}>
        <h3 style={{marginTop:0}}>{title}</h3>
        <p style={{opacity:.85}}>{body}</p>
        <div style={{display:"flex", gap:8, justifyContent:"flex-end"}}>
          <button className="button secondary" onClick={onCancel}>Cancel</button>
          <button className="button danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}