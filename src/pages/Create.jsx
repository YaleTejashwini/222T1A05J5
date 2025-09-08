import { useEffect, useMemo, useState } from "react";
import UrlForm from "../components/UrlForm.jsx";
import UrlTable from "../components/UrlTable.jsx";
import Toast from "../components/Toast.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import * as db from "../lib/storage.js";
import { createShort } from "../lib/shortener.js";

export default function Create() {
  const [items, setItems] = useState(db.all());
  const [toast, setToast] = useState({ msg: "", type: "info" });
  const [confirm, setConfirm] = useState({ open:false, code:null });

  useEffect(()=> {
    const listener = () => setItems(db.all());
    window.addEventListener("storage", listener);
    return () => window.removeEventListener("storage", listener);
  }, []);

  const domain = useMemo(()=> window.location.origin + "/", []);

  async function handleCreate(url, custom) {
    const item = createShort(url, custom);
    item.shortUrl = domain + item.code;
    setItems(db.all());
    setToast({ msg: "Short URL created!", type: "info" });
    return item;
  }

  function handleCopy(text) {
    navigator.clipboard?.writeText(text).then(
      () => setToast({ msg: "Copied to clipboard", type: "info" }),
      () => setToast({ msg: "Copy failed. Select and copy manually.", type: "error" })
    );
  }

  function requestDelete(code) {
    setConfirm({ open:true, code });
  }

  function confirmDelete() {
    db.remove(confirm.code);
    setItems(db.all());
    setConfirm({ open:false, code:null });
    setToast({ msg: "Deleted.", type:"info" });
  }

  return (
    <div style={{display:"grid", gap:16}}>
      <div className="card">
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
          <div>
            <h2 style={{marginTop:0}}>Create a short link</h2>
            <div style={{opacity:.8}}>Base domain: <span className="badge">{domain}</span></div>
          </div>
        </div>
      </div>

      <UrlForm onCreate={handleCreate} />
      <UrlTable items={items} onCopy={handleCopy} onDelete={requestDelete} />

      <ConfirmDialog
        open={confirm.open}
        title="Delete short URL?"
        body={`This will permanently remove the code "${confirm.code}".`}
        onCancel={()=>setConfirm({open:false, code:null})}
        onConfirm={confirmDelete}
      />
      <Toast message={toast.msg} type={toast.type} onClose={()=>setToast({msg:""})} />
    </div>
  );
}