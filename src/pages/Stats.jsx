import { useEffect, useMemo, useRef } from "react";
import * as db from "../lib/storage.js";

export default function Stats() {
  const items = db.all();
  const total = items.length;
  const clicks = items.reduce((a,b)=>a+b.clicks,0);
  const top = [...items].sort((a,b)=>b.clicks-a.clicks).slice(0,5);

  const canvasRef = useRef(null);

  // Draw a simple bar chart without external libs
  const chartData = useMemo(()=> top.map(x=>({label:x.code, value:x.clicks})), [items]);

  useEffect(()=>{
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width = Math.min(800, canvas.parentElement.clientWidth-32);
    const h = canvas.height = 280;
    ctx.clearRect(0,0,w,h);
    const pad = 32;
    const bw = (w - pad*2) / Math.max(chartData.length,1);
    const vmax = Math.max(...chartData.map(d=>d.value), 5);
    ctx.font = "12px system-ui";
    chartData.forEach((d,i)=>{
      const x = pad + i*bw + 8;
      const barW = bw - 16;
      const barH = (d.value / vmax) * (h - pad*2);
      ctx.fillStyle = "#5b8cff";
      ctx.fillRect(x, h-pad-barH, barW, barH);
      ctx.fillStyle = "#cfd6ff";
      ctx.fillText(d.label, x, h-pad+16);
      ctx.fillText(String(d.value), x, h-pad-barH-6);
    });
    ctx.strokeStyle = "rgba(255,255,255,.15)";
    ctx.beginPath();
    ctx.moveTo(pad, h-pad); ctx.lineTo(w-pad, h-pad); ctx.stroke();
  }, [chartData]);

  return (
    <div className="card" style={{display:"grid", gap:12}}>
      <h2 style={{marginTop:0}}>Statistics</h2>
      <div style={{display:"flex", gap:12, flexWrap:"wrap"}}>
        <Stat title="Total Short URLs" value={total} />
        <Stat title="Total Clicks" value={clicks} />
        <Stat title="Top Link" value={top[0]?.code ?? "—"} />
      </div>

      <h3>Top 5 by clicks</h3>
      <canvas ref={canvasRef} style={{maxWidth:"100%"}} />
      <small style={{opacity:.75}}>Charts render client-side using &lt;canvas&gt;.</small>
    </div>
  );
}

function Stat({title, value}) {
  return (
    <div className="card" style={{minWidth:220}}>
      <div style={{fontSize:12, opacity:.7}}>{title}</div>
      <div style={{fontSize:28, fontWeight:700}}>{value}</div>
    </div>
  );
}