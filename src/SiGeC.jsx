import { useState, useEffect, useRef } from "react";

/* ─────────────────────────── GLOBAL STYLES ─────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; }
  :root {
    --ink: #0d1117;
    --ink2: #1c2333;
    --slate: #3d4f6e;
    --muted: #6b7a99;
    --border: #e1e7f0;
    --surface: #f5f7fb;
    --white: #ffffff;
    --blue: #1a56db;
    --blue-light: #e8f0fe;
    --green: #0d7f5f;
    --green-light: #dcf5ec;
    --amber: #b45309;
    --amber-light: #fef3c7;
    --red: #be123c;
    --red-light: #ffe4e6;
    --accent: #1a56db;
  }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: var(--surface); }
  ::-webkit-scrollbar-thumb { background: #c1cce0; border-radius: 3px; }
  input, textarea, select { font-family: 'DM Sans', sans-serif; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }
  .fade-up { animation: fadeUp 0.35s ease forwards; }
`;

/* ─────────────────────────── MOCK DATA ─────────────────────────── */
const CONVENIOS = [
  {
    id: 1, nombre: "CCT 130/75 – Comercio", sindicato: "FAECYS", sector: "Comercio",
    rama: "Retail y distribución", jurisdiccion: "Nacional",
    empresa: "CAME", vigencia: "2024-03-01", vencimiento: "2025-02-28", estado: "Vigente",
    partes: "FAECYS / CAME", trabajadores: 1200000,
    clausulas: [
      { tipo: "Salario Básico", detalle: "Cat. A: $350.000 · Cat. B: $420.000 · Cat. C: $510.000" },
      { tipo: "Jornada laboral", detalle: "8 hs diarias, 48 hs semanales" },
      { tipo: "Horas extra", detalle: "50% hábiles, 100% feriados" },
      { tipo: "Vacaciones", detalle: "14 días (≤5 años) · 21 días (5-10 años)" },
      { tipo: "Enfermedad", detalle: "3 meses con goce de sueldo, renovable" },
      { tipo: "Antigüedad", detalle: "1% por año sobre básico" },
      { tipo: "Zona desfavorable", detalle: "No aplica" },
    ],
    historial: ["CCT 130/75 original (1975)", "Acta paritaria 2020 +35%", "Acta paritaria 2022 +60%", "Acta paritaria 2023 +118%"],
  },
  {
    id: 2, nombre: "CCT 260/75 – Construcción", sindicato: "UOCRA", sector: "Construcción",
    rama: "Obra civil y pública", jurisdiccion: "Nacional",
    empresa: "CAMARCO", vigencia: "2024-01-01", vencimiento: "2024-12-31", estado: "En renovación",
    partes: "UOCRA / CAMARCO", trabajadores: 500000,
    clausulas: [
      { tipo: "Salario Básico", detalle: "Oficial: $480.000 · Medio Oficial: $380.000 · Ayudante: $310.000" },
      { tipo: "Jornada laboral", detalle: "9 hs diarias en obra" },
      { tipo: "Horas extra", detalle: "100% recargo siempre" },
      { tipo: "Vacaciones", detalle: "12 días (≤3 años) · 18 días (3-10 años)" },
      { tipo: "Enfermedad", detalle: "1 a 3 meses según antigüedad" },
      { tipo: "Antigüedad", detalle: "0.5% por año sobre básico" },
      { tipo: "Zona desfavorable", detalle: "15% adicional zona Patagónica" },
    ],
    historial: ["CCT 260/75 original (1975)", "Modificación 2018", "Acta paritaria 2023 +95%"],
  },
  {
    id: 3, nombre: "CCT 122/75 – Gastronómicos", sindicato: "UTHGRA", sector: "Gastronomía",
    rama: "Hotelería y restauración", jurisdiccion: "Nacional",
    empresa: "FEHGRA", vigencia: "2024-06-01", vencimiento: "2025-05-31", estado: "Vigente",
    partes: "UTHGRA / FEHGRA", trabajadores: 320000,
    clausulas: [
      { tipo: "Salario Básico", detalle: "Recepcionista: $390.000 · Mozo: $340.000 · Cocinero: $460.000" },
      { tipo: "Jornada laboral", detalle: "8 hs con rotación de turnos" },
      { tipo: "Horas extra", detalle: "50% hábiles, 100% fin de semana y feriados" },
      { tipo: "Vacaciones", detalle: "15 días (≤5 años) · 21 días (5-10 años)" },
      { tipo: "Enfermedad", detalle: "Hasta 6 meses con goce total" },
      { tipo: "Antigüedad", detalle: "1% por año sobre básico" },
      { tipo: "Zona desfavorable", detalle: "No aplica" },
    ],
    historial: ["CCT 122/75 original (1975)", "Acta 2021 +45%", "Acta 2023 +110%"],
  },
  {
    id: 4, nombre: "CCT 201/92 – Metalúrgicos", sindicato: "UOM", sector: "Metalurgia",
    rama: "Industria manufacturera", jurisdiccion: "Nacional",
    empresa: "ADIMRA", vigencia: "2023-11-01", vencimiento: "2024-10-31", estado: "Vencido",
    partes: "UOM / ADIMRA", trabajadores: 290000,
    clausulas: [
      { tipo: "Salario Básico", detalle: "Op. Calificado: $520.000 · Operario: $410.000 · Aprendiz: $280.000" },
      { tipo: "Jornada laboral", detalle: "8 hs, posibilidad de 2 turnos" },
      { tipo: "Horas extra", detalle: "50% primeras 2 hs, 100% siguientes y feriados" },
      { tipo: "Vacaciones", detalle: "14 días (≤5 años) · 21 días (5-10 años)" },
      { tipo: "Enfermedad", detalle: "3 meses, prorrogables a 6" },
      { tipo: "Antigüedad", detalle: "1% por año sobre básico" },
      { tipo: "Zona desfavorable", detalle: "10% adicional zona sur" },
    ],
    historial: ["CCT 201/92 original (1992)", "Modificación 2005", "Acta 2022 +90%", "Acta 2023 +105%"],
  },
];

const RECLAMOS = [
  { id: 1, convenio: "CCT 130/75", tipo: "Individual", descripcion: "Diferencia salarial categoría B", estado: "En proceso", fecha: "2024-11-10", prioridad: "Alta" },
  { id: 2, convenio: "CCT 260/75", tipo: "Colectivo", descripcion: "Pago de horas extra no reconocidas", estado: "Resuelto", fecha: "2024-10-05", prioridad: "Media" },
  { id: 3, convenio: "CCT 201/92", tipo: "Individual", descripcion: "Encuadramiento incorrecto de puesto", estado: "Pendiente", fecha: "2024-12-01", prioridad: "Alta" },
  { id: 4, convenio: "CCT 122/75", tipo: "Colectivo", descripcion: "Reconocimiento adicional feriados", estado: "En proceso", fecha: "2024-11-22", prioridad: "Baja" },
];

/* ─────────────────────────── HELPERS ─────────────────────────── */
const STATUS = {
  Vigente:        { bg: "#dcf5ec", text: "#0d7f5f", dot: "#10b981" },
  "En renovación":{ bg: "#fef3c7", text: "#b45309", dot: "#f59e0b" },
  Vencido:        { bg: "#ffe4e6", text: "#be123c", dot: "#f43f5e" },
};

const RECLAMO_STATUS = {
  "En proceso": { bg: "#e8f0fe", text: "#1a56db" },
  Resuelto:     { bg: "#dcf5ec", text: "#0d7f5f" },
  Pendiente:    { bg: "#fef3c7", text: "#b45309" },
};

function Badge({ label, scheme }) {
  const s = scheme || STATUS[label] || { bg: "#f1f5f9", text: "#3d4f6e" };
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, background:s.bg, color:s.text,
      borderRadius:20, padding:"3px 11px", fontSize:11, fontWeight:700, letterSpacing:.3 }}>
      {s.dot && <span style={{ width:6,height:6,borderRadius:"50%",background:s.dot,display:"inline-block" }}/>}
      {label}
    </span>
  );
}

function Spinner({ size=28 }) {
  return (
    <div style={{ display:"flex",justifyContent:"center",padding:"28px 0" }}>
      <div style={{ width:size,height:size,borderRadius:"50%",
        border:`3px solid var(--border)`,borderTop:`3px solid var(--blue)`,
        animation:"spin .7s linear infinite" }}/>
    </div>
  );
}

function Card({ children, style={} }) {
  return (
    <div style={{ background:"var(--white)", borderRadius:14, border:"1px solid var(--border)",
      boxShadow:"0 1px 6px rgba(0,0,0,.05)", padding:22, ...style }}>
      {children}
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom:18 }}>
      <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:22, color:"var(--ink)", fontWeight:400 }}>{children}</h2>
      {sub && <p style={{ fontSize:13, color:"var(--muted)", marginTop:4 }}>{sub}</p>}
    </div>
  );
}

async function callClaude(system, user) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY,          // ← agregá esto
      "anthropic-version": "2023-06-01",         // ← y esto
      "anthropic-dangerous-direct-browser-access": "true"  // ← necesario para llamadas desde el browser
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1200,
      system,
      messages: [{ role: "user", content: user }]
    })
  });
  const d = await res.json();
  return d.content?.map(b => b.text || "").join("") || "Error al obtener respuesta.";
}

function AIBox({ text }) {
  return (
    <div style={{ marginTop:16, background:"#f8faff", border:"1px solid #c7d8f7",
      borderRadius:12, padding:18, fontSize:13, color:"var(--ink)", lineHeight:1.8,
      whiteSpace:"pre-wrap", animation:"fadeUp .3s ease" }}>
      <span style={{ display:"inline-flex",alignItems:"center",gap:6,
        fontWeight:700,color:"var(--blue)",fontSize:12,marginBottom:10,display:"block" }}>
        ✦ Respuesta del asistente IA
      </span>
      {text}
    </div>
  );
}

function Input({ value, onChange, placeholder, onKeyDown, style={} }) {
  return (
    <input value={value} onChange={onChange} onKeyDown={onKeyDown} placeholder={placeholder}
      style={{ padding:"10px 14px", borderRadius:8, border:"1.5px solid var(--border)",
        fontSize:13, color:"var(--ink)", background:"var(--white)", outline:"none",
        transition:"border .15s", ...style }}
      onFocus={e=>e.target.style.borderColor="var(--blue)"}
      onBlur={e=>e.target.style.borderColor="var(--border)"} />
  );
}

function Btn({ children, onClick, disabled, variant="primary", style={} }) {
  const base = { padding:"10px 20px", borderRadius:9, fontSize:13, fontWeight:600,
    border:"none", cursor:disabled?"default":"pointer", transition:"all .15s",
    display:"inline-flex", alignItems:"center", gap:6, ...style };
  const variants = {
    primary: { background: disabled?"#93c5fd":"var(--blue)", color:"#fff" },
    ghost:   { background:"var(--surface)", color:"var(--slate)", border:"1px solid var(--border)" },
    danger:  { background: disabled?"#fca5a5":"var(--red)", color:"#fff" },
    success: { background: disabled?"#6ee7b7":"var(--green)", color:"#fff" },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>{children}</button>;
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 1 – PANEL DE CONTROL
═══════════════════════════════════════════════════════════════ */
function PanelControl() {
  const [search, setSearch] = useState("");
  const [filterSind, setFilterSind] = useState("");
  const [filterSec, setFilterSec] = useState("");
  const [filterEst, setFilterEst] = useState("");
  const [selected, setSelected] = useState(null);

  const sindicatos = [...new Set(CONVENIOS.map(c=>c.sindicato))];
  const sectores   = [...new Set(CONVENIOS.map(c=>c.sector))];

  const filtered = CONVENIOS.filter(c =>
    (!search    || c.nombre.toLowerCase().includes(search.toLowerCase()) ||
                   c.sindicato.toLowerCase().includes(search.toLowerCase())) &&
    (!filterSind || c.sindicato === filterSind) &&
    (!filterSec  || c.sector === filterSec) &&
    (!filterEst  || c.estado === filterEst)
  );

  const proximos = CONVENIOS.filter(c => {
    if (c.estado === "Vencido") return true;
    const d = new Date(c.vencimiento);
    const diff = (d - new Date()) / (1000*60*60*24);
    return diff < 90;
  });

  const cumplimiento = Math.round(
    (CONVENIOS.filter(c=>c.estado==="Vigente").length / CONVENIOS.length) * 100
  );

  return (
    <div style={{ display:"grid", gap:20 }}>
      {/* KPI row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14 }}>
        {[
          { icon:"📋", val:CONVENIOS.length, lbl:"Convenios totales", color:"var(--blue)", bg:"var(--blue-light)" },
          { icon:"✅", val:CONVENIOS.filter(c=>c.estado==="Vigente").length, lbl:"Vigentes", color:"var(--green)", bg:"var(--green-light)" },
          { icon:"🔄", val:CONVENIOS.filter(c=>c.estado==="En renovación").length, lbl:"En renovación", color:"var(--amber)", bg:"var(--amber-light)" },
          { icon:"⚠️", val:CONVENIOS.filter(c=>c.estado==="Vencido").length, lbl:"Vencidos", color:"var(--red)", bg:"var(--red-light)" },
          { icon:"📊", val:`${cumplimiento}%`, lbl:"Cumplimiento", color:"var(--blue)", bg:"var(--blue-light)" },
        ].map(k=>(
          <Card key={k.lbl} style={{ padding:18, background:k.bg, border:`1px solid ${k.bg}` }}>
            <div style={{ fontSize:22, marginBottom:6 }}>{k.icon}</div>
            <div style={{ fontSize:26, fontWeight:800, color:k.color, lineHeight:1 }}>{k.val}</div>
            <div style={{ fontSize:12, color:k.color, opacity:.75, marginTop:4, fontWeight:600 }}>{k.lbl}</div>
          </Card>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:20 }}>
        {/* Buscador + tabla */}
        <div style={{ display:"grid", gap:14 }}>
          <Card>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:12 }}>
              🔍 Buscador universal de CCT
            </div>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:14 }}>
              <Input value={search} onChange={e=>setSearch(e.target.value)}
                placeholder="Buscar por nombre o sindicato…" style={{ flex:1,minWidth:180 }}/>
              <select value={filterSind} onChange={e=>setFilterSind(e.target.value)}
                style={{ padding:"10px 12px",borderRadius:8,border:"1.5px solid var(--border)",fontSize:13,background:"var(--white)",color:"var(--ink)" }}>
                <option value="">Todos los sindicatos</option>
                {sindicatos.map(s=><option key={s}>{s}</option>)}
              </select>
              <select value={filterSec} onChange={e=>setFilterSec(e.target.value)}
                style={{ padding:"10px 12px",borderRadius:8,border:"1.5px solid var(--border)",fontSize:13,background:"var(--white)",color:"var(--ink)" }}>
                <option value="">Todos los sectores</option>
                {sectores.map(s=><option key={s}>{s}</option>)}
              </select>
              <select value={filterEst} onChange={e=>setFilterEst(e.target.value)}
                style={{ padding:"10px 12px",borderRadius:8,border:"1.5px solid var(--border)",fontSize:13,background:"var(--white)",color:"var(--ink)" }}>
                <option value="">Todos los estados</option>
                {["Vigente","En renovación","Vencido"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>

            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr style={{ borderBottom:"2px solid var(--border)" }}>
                    {["Convenio","Sindicato","Sector","Jurisdicción","Vigencia","Estado",""].map(h=>(
                      <th key={h} style={{ padding:"8px 12px",textAlign:"left",fontSize:11,
                        fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:.8 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c=>(
                    <tr key={c.id} style={{ borderBottom:"1px solid var(--surface)",
                      background: selected?.id===c.id ? "var(--blue-light)" : "transparent",
                      transition:"background .12s" }}>
                      <td style={{ padding:"10px 12px",fontWeight:600,color:"var(--ink)" }}>{c.nombre}</td>
                      <td style={{ padding:"10px 12px",color:"var(--slate)" }}>{c.sindicato}</td>
                      <td style={{ padding:"10px 12px",color:"var(--slate)" }}>{c.sector}</td>
                      <td style={{ padding:"10px 12px",color:"var(--slate)" }}>{c.jurisdiccion}</td>
                      <td style={{ padding:"10px 12px",color:"var(--slate)",fontSize:12 }}>{c.vigencia} → {c.vencimiento}</td>
                      <td style={{ padding:"10px 12px" }}><Badge label={c.estado}/></td>
                      <td style={{ padding:"10px 12px" }}>
                        <button onClick={()=>setSelected(selected?.id===c.id?null:c)}
                          style={{ fontSize:11,padding:"4px 10px",borderRadius:6,border:"1px solid var(--border)",
                            background:selected?.id===c.id?"var(--blue)":"var(--white)",
                            color:selected?.id===c.id?"#fff":"var(--slate)",cursor:"pointer",fontWeight:600 }}>
                          {selected?.id===c.id ? "Ocultar" : "Ver"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length===0 && <p style={{ textAlign:"center",padding:30,color:"var(--muted)" }}>Sin resultados</p>}
            </div>
          </Card>

          {/* Detalle expandido */}
          {selected && (
            <Card style={{ animation:"fadeUp .3s ease", border:"2px solid var(--blue)" }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10,marginBottom:16 }}>
                <div>
                  <div style={{ fontFamily:"'DM Serif Display',serif",fontSize:18,color:"var(--ink)" }}>{selected.nombre}</div>
                  <div style={{ fontSize:13,color:"var(--muted)",marginTop:3 }}>Partes: {selected.partes} · Trabajadores alcanzados: {selected.trabajadores.toLocaleString()}</div>
                </div>
                <Badge label={selected.estado}/>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14 }}>
                {selected.clausulas.map((cl,i)=>(
                  <div key={i} style={{ background:"var(--surface)",borderRadius:8,padding:"9px 13px",display:"flex",gap:10 }}>
                    <span style={{ fontSize:11,fontWeight:700,color:"var(--blue)",minWidth:120 }}>{cl.tipo}</span>
                    <span style={{ fontSize:12,color:"var(--slate)" }}>{cl.detalle}</span>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:8 }}>📁 Historial documental</div>
                <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
                  {selected.historial.map((h,i)=>(
                    <span key={i} style={{ fontSize:12,background:"var(--surface)",color:"var(--slate)",
                      padding:"4px 10px",borderRadius:6,border:"1px solid var(--border)" }}>📄 {h}</span>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar: alertas + cumplimiento */}
        <div style={{ display:"grid", gap:14, alignContent:"start" }}>
          <Card>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:14 }}>
              🔔 Alertas de vencimiento
            </div>
            {proximos.length===0
              ? <p style={{ fontSize:13,color:"var(--muted)",textAlign:"center",padding:"16px 0" }}>Sin alertas</p>
              : proximos.map(c=>{
                  const dias = Math.round((new Date(c.vencimiento)-new Date())/(1000*60*60*24));
                  return (
                    <div key={c.id} style={{ padding:"10px 12px",borderRadius:9,marginBottom:8,
                      background: c.estado==="Vencido" ? "var(--red-light)" : "var(--amber-light)",
                      border:`1px solid ${c.estado==="Vencido"?"#fecdd3":"#fde68a"}` }}>
                      <div style={{ fontWeight:600,fontSize:12,color:"var(--ink)" }}>{c.nombre}</div>
                      <div style={{ fontSize:11,marginTop:3,color: c.estado==="Vencido"?"var(--red)":"var(--amber)",fontWeight:600 }}>
                        {c.estado==="Vencido" ? `Venció ${Math.abs(dias)}d atrás` : `Vence en ${dias} días`}
                      </div>
                    </div>
                  );
                })}
          </Card>

          <Card>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:14 }}>
              📊 Estado de cumplimiento
            </div>
            <div style={{ textAlign:"center",marginBottom:14 }}>
              <div style={{ fontSize:42,fontWeight:800,color:"var(--green)" }}>{cumplimiento}%</div>
              <div style={{ fontSize:12,color:"var(--muted)" }}>Convenios al día</div>
            </div>
            <div style={{ background:"var(--surface)",borderRadius:99,height:10,overflow:"hidden",marginBottom:16 }}>
              <div style={{ height:"100%",width:`${cumplimiento}%`,
                background:"linear-gradient(90deg,var(--blue),var(--green))",borderRadius:99,transition:"width 1s" }}/>
            </div>
            {[["Vigentes",CONVENIOS.filter(c=>c.estado==="Vigente").length,"var(--green)"],
              ["En renovación",CONVENIOS.filter(c=>c.estado==="En renovación").length,"var(--amber)"],
              ["Vencidos",CONVENIOS.filter(c=>c.estado==="Vencido").length,"var(--red)"]
            ].map(([lbl,val,col])=>(
              <div key={lbl} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",
                padding:"6px 0",borderBottom:"1px solid var(--surface)" }}>
                <span style={{ fontSize:13,color:"var(--slate)" }}>{lbl}</span>
                <span style={{ fontWeight:700,color:col }}>{val}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 2 – COMPARADOR
═══════════════════════════════════════════════════════════════ */
function Comparador() {
  const [convA, setConvA] = useState(null);
  const [convB, setConvB] = useState(null);
  const [analisisIA, setAnalisisIA] = useState("");
  const [loadingIA, setLoadingIA] = useState(false);

  const TIPOS = [...new Set(CONVENIOS.flatMap(c=>c.clausulas.map(cl=>cl.tipo)))];

  async function handleIA() {
    if (!convA||!convB) return;
    setLoadingIA(true); setAnalisisIA("");
    const fmtC = c => c.clausulas.map(cl=>`${cl.tipo}: ${cl.detalle}`).join("\n");
    const sys = `Sos experto en relaciones colectivas de trabajo en Argentina. Comparás convenios objetivamente. Usá formato claro con secciones.`;
    const msg = `Comparar:\n\n[A] ${convA.nombre}\n${fmtC(convA)}\n\n[B] ${convB.nombre}\n${fmtC(convB)}\n\nAnalizá: diferencias salariales, jornada, beneficios, antigüedad. Indicá cuál es más favorable para el trabajador punto por punto. Finalizá con recomendaciones para el empleador.`;
    setAnalisisIA(await callClaude(sys,msg));
    setLoadingIA(false);
  }

  return (
    <div style={{ display:"grid",gap:20 }}>
      <SectionTitle sub="Contrastá cláusulas entre convenios para detectar brechas y oportunidades">
        Comparador de Convenios
      </SectionTitle>

      {/* Selectores */}
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        {[{lbl:"Convenio A",val:convA,set:setConvA,other:convB,color:"var(--blue)"},
          {lbl:"Convenio B",val:convB,set:setConvB,other:convA,color:"var(--green)"}].map(({lbl,val,set,other,color})=>(
          <Card key={lbl}>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:10 }}>{lbl}</div>
            {CONVENIOS.map(c=>(
              <div key={c.id} onClick={()=>set(c)}
                style={{ padding:"11px 13px",borderRadius:9,marginBottom:6,cursor:"pointer",
                  border:`2px solid ${val?.id===c.id?color:"var(--border)"}`,
                  background: val?.id===c.id ? (color==="var(--blue)"?"var(--blue-light)":"var(--green-light)") : "var(--surface)",
                  opacity: other?.id===c.id?.6:1, pointerEvents: other?.id===c.id?"none":"auto",
                  transition:"all .15s" }}>
                <div style={{ fontWeight:600,fontSize:13,color:"var(--ink)" }}>{c.nombre}</div>
                <div style={{ fontSize:11,color:"var(--muted)",marginTop:2 }}>{c.sindicato} · {c.sector}</div>
                <div style={{ marginTop:5 }}><Badge label={c.estado}/></div>
              </div>
            ))}
          </Card>
        ))}
      </div>

      {/* Tabla comparativa */}
      {convA && convB && (
        <>
          <Card>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:14 }}>
              📊 Matriz de condiciones laborales
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%",borderCollapse:"collapse",fontSize:13 }}>
                <thead>
                  <tr style={{ borderBottom:"2px solid var(--border)" }}>
                    <th style={{ padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:.8 }}>Cláusula</th>
                    <th style={{ padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:"var(--blue)",textTransform:"uppercase" }}>{convA.nombre.split("–")[0].trim()}</th>
                    <th style={{ padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:"var(--green)",textTransform:"uppercase" }}>{convB.nombre.split("–")[0].trim()}</th>
                  </tr>
                </thead>
                <tbody>
                  {TIPOS.map((tipo,i)=>{
                    const cA = convA.clausulas.find(c=>c.tipo===tipo);
                    const cB = convB.clausulas.find(c=>c.tipo===tipo);
                    return (
                      <tr key={tipo} style={{ borderBottom:"1px solid var(--surface)",background:i%2===0?"transparent":"var(--surface)" }}>
                        <td style={{ padding:"10px 14px",fontWeight:600,color:"var(--ink)" }}>{tipo}</td>
                        <td style={{ padding:"10px 14px",color:"#1e40af" }}>{cA?.detalle||"—"}</td>
                        <td style={{ padding:"10px 14px",color:"#166534" }}>{cB?.detalle||"—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <Btn onClick={handleIA} disabled={loadingIA} style={{ width:"100%",justifyContent:"center",padding:"12px 0" }}>
              {loadingIA ? "Analizando..." : "✦ Análisis comparativo con IA · Benchmarking"}
            </Btn>
            {loadingIA && <Spinner/>}
            {analisisIA && <AIBox text={analisisIA}/>}
          </Card>
        </>
      )}
      {(!convA || !convB) && (
        <div style={{ textAlign:"center",padding:"40px 20px",color:"var(--muted)",fontSize:13 }}>
          Seleccioná un convenio en cada columna para comenzar la comparación
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 3 – SIMULADOR DE NEGOCIACIÓN
═══════════════════════════════════════════════════════════════ */
function SimuladorNegociacion() {
  const [convenio, setConvenio] = useState(CONVENIOS[0]);
  const [aumento, setAumento] = useState(30);
  const [inflacion, setInflacion] = useState(50);
  const [trabajadores, setTrabajadores] = useState(100);
  const [propuesta, setPropuesta] = useState("");
  const [propuestas, setPropuestas] = useState([]);
  const [analisisIA, setAnalisisIA] = useState("");
  const [loadingIA, setLoadingIA] = useState(false);

  const basicoBase = parseInt(convenio.clausulas[0].detalle.match(/\$([0-9.]+)/)?.[1]?.replace(".","") || "400000");
  const nuevoBasico = Math.round(basicoBase * (1 + aumento/100));
  const costoMensual = nuevoBasico * trabajadores;
  const costoAnual = costoMensual * 13;
  const impactoReal = aumento - inflacion;

  async function handleBATNA() {
    setLoadingIA(true); setAnalisisIA("");
    const sys = `Sos consultor experto en negociaciones paritarias en Argentina. Analizás escenarios con datos económicos concretos. Sé directo y estratégico.`;
    const msg = `Convenio: ${convenio.nombre}\nAumento propuesto: ${aumento}%\nInflación estimada: ${inflacion}%\nTrabajadores: ${trabajadores}\nSalario base actual: $${basicoBase.toLocaleString()}\nNuevo salario proyectado: $${nuevoBasico.toLocaleString()}\nCosto mensual adicional: $${(costoMensual-basicoBase*trabajadores).toLocaleString()}\nCosto anual total: $${costoAnual.toLocaleString()}\n\nPropuestas registradas: ${propuestas.map(p=>p.texto).join(" | ") || "ninguna"}\n\nAnalizá la viabilidad del aumento, si cubre la inflación, el impacto en el costo laboral, y sugerí una estrategia BATNA (mejor alternativa a un acuerdo negociado) para la empresa y para el sindicato.`;
    setAnalisisIA(await callClaude(sys,msg));
    setLoadingIA(false);
  }

  function addPropuesta() {
    if (!propuesta.trim()) return;
    setPropuestas(p=>[...p,{ id:Date.now(), texto:propuesta, fecha:new Date().toLocaleDateString("es-AR"), estado:"Pendiente" }]);
    setPropuesta("");
  }

  return (
    <div style={{ display:"grid",gap:20 }}>
      <SectionTitle sub="Simulá impactos económicos y registrá propuestas durante las tratativas paritarias">
        Simulador de Negociación & BATNA
      </SectionTitle>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,flexWrap:"wrap" }}>
        {/* Calculadora */}
        <Card>
          <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:14 }}>
            🧮 Calculadora de costo laboral
          </div>
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:12,fontWeight:700,color:"var(--slate)",display:"block",marginBottom:6 }}>Convenio base</label>
            <select value={convenio.id} onChange={e=>setConvenio(CONVENIOS.find(c=>c.id===parseInt(e.target.value)))}
              style={{ width:"100%",padding:"10px 12px",borderRadius:8,border:"1.5px solid var(--border)",fontSize:13 }}>
              {CONVENIOS.map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          {[
            { label:`Aumento propuesto: ${aumento}%`, val:aumento, set:setAumento, min:0, max:200, color:"var(--blue)" },
            { label:`Inflación estimada: ${inflacion}%`, val:inflacion, set:setInflacion, min:0, max:300, color:"var(--amber)" },
            { label:`Trabajadores: ${trabajadores}`, val:trabajadores, set:setTrabajadores, min:1, max:5000, color:"var(--green)" },
          ].map(({label,val,set,min,max,color})=>(
            <div key={label} style={{ marginBottom:14 }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5 }}>
                <label style={{ fontSize:12,fontWeight:700,color:"var(--slate)" }}>{label}</label>
              </div>
              <input type="range" min={min} max={max} value={val} onChange={e=>set(+e.target.value)}
                style={{ width:"100%",accentColor:color }}/>
            </div>
          ))}

          <div style={{ borderTop:"1px solid var(--border)",paddingTop:14,marginTop:4,display:"grid",gap:10 }}>
            {[
              { lbl:"Salario base actual",    val:`$${basicoBase.toLocaleString()}`, color:"var(--slate)" },
              { lbl:"Nuevo salario básico",   val:`$${nuevoBasico.toLocaleString()}`, color:"var(--blue)", bold:true },
              { lbl:"Costo mensual (total)",  val:`$${costoMensual.toLocaleString()}`, color:"var(--ink)" },
              { lbl:"Costo anual proyectado", val:`$${costoAnual.toLocaleString()}`, color:"var(--ink)" },
              { lbl:"Impacto real (vs inflación)", val:`${impactoReal>0?"+":""}${impactoReal}%`,
                color:impactoReal>=0?"var(--green)":"var(--red)", bold:true },
            ].map(({lbl,val,color,bold})=>(
              <div key={lbl} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",
                padding:"7px 10px",borderRadius:7,background:"var(--surface)" }}>
                <span style={{ fontSize:12,color:"var(--muted)" }}>{lbl}</span>
                <span style={{ fontSize:13,fontWeight:bold?700:500,color }}>{val}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Registro de propuestas + BATNA */}
        <div style={{ display:"grid",gap:14,alignContent:"start" }}>
          <Card>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:12 }}>
              📝 Registro de propuestas paritarias
            </div>
            <div style={{ display:"flex",gap:8,marginBottom:12 }}>
              <Input value={propuesta} onChange={e=>setPropuesta(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&addPropuesta()}
                placeholder="Ej: Aumento 25% en 3 cuotas..." style={{ flex:1 }}/>
              <Btn onClick={addPropuesta} variant="ghost">+ Agregar</Btn>
            </div>
            {propuestas.length===0
              ? <p style={{ fontSize:12,color:"var(--muted)",textAlign:"center",padding:"12px 0" }}>Sin propuestas registradas</p>
              : propuestas.map((p,i)=>(
                <div key={p.id} style={{ padding:"9px 12px",borderRadius:8,marginBottom:6,
                  background:"var(--surface)",border:"1px solid var(--border)",
                  display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                  <div>
                    <span style={{ fontSize:13,color:"var(--ink)",fontWeight:500 }}>{p.texto}</span>
                    <span style={{ fontSize:11,color:"var(--muted)",display:"block",marginTop:2 }}>📅 {p.fecha}</span>
                  </div>
                  <button onClick={()=>setPropuestas(pr=>pr.filter(x=>x.id!==p.id))}
                    style={{ background:"none",border:"none",color:"var(--muted)",cursor:"pointer",fontSize:16 }}>×</button>
                </div>
              ))}
          </Card>

          <Card>
            <Btn onClick={handleBATNA} disabled={loadingIA} style={{ width:"100%",justifyContent:"center",padding:"11px 0" }}>
              {loadingIA ? "Calculando..." : "✦ Evaluar estrategia BATNA con IA"}
            </Btn>
            {loadingIA && <Spinner/>}
            {analisisIA && <AIBox text={analisisIA}/>}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 4 – GENERADOR DE CLÁUSULAS
═══════════════════════════════════════════════════════════════ */
function GeneradorClausulas() {
  const [sector, setSector]     = useState("");
  const [tipo, setTipo]         = useState("");
  const [contexto, setContexto] = useState("");
  const [innovacion, setInnovacion] = useState(false);
  const [resultado, setResultado]   = useState("");
  const [loading, setLoading]       = useState(false);
  const [query, setQuery]     = useState("");
  const [respConsulta, setRespConsulta] = useState("");
  const [loadingC, setLoadingC]        = useState(false);

  const TIPOS_CLAUSULA = [
    "Salario y remuneración","Jornada laboral","Vacaciones y licencias",
    "Salud y seguridad","Capacitación y desarrollo","Resolución de conflictos",
    "Teletrabajo / trabajo remoto","Beneficios adicionales",
    "Robótica e inteligencia artificial","Protección de datos y privacidad",
    "Modalidades flexibles","Equidad e igualdad de género",
  ];

  async function handleGenerar() {
    setLoading(true); setResultado("");
    const sys = `Sos redactor experto de convenios colectivos en Argentina. Redactás cláusulas claras, equitativas, con fundamento en la LCT y jurisprudencia. Incluís contexto normativo y alternativas.`;
    const msg = `Redactá una cláusula modelo para un CCT del sector "${sector}" sobre "${tipo}".${contexto?` Contexto: ${contexto}.`:""}${innovacion?" Incorporá aspectos de innovación tecnológica (robótica, IA, automatización).":""}\n\nEstructurá la respuesta:\n1. TEXTO DE LA CLÁUSULA (formal, redactado para incluir en un CCT)\n2. FUNDAMENTO LEGAL (LCT, decretos, normas)\n3. CONSIDERACIONES PARA LA NEGOCIACIÓN\n4. VARIANTES (PYME vs gran empresa)\n5. BENCHMARKING (mencionar si existen cláusulas similares en otros CCT argentinos)`;
    setResultado(await callClaude(sys,msg));
    setLoading(false);
  }

  async function handleConsulta() {
    setLoadingC(true); setRespConsulta("");
    const sys = `Sos abogado laboralista especialista en CCT argentinos. Respondés consultas sobre interpretación normativa de forma clara y precisa.`;
    setRespConsulta(await callClaude(sys, query));
    setLoadingC(false);
  }

  return (
    <div style={{ display:"grid",gap:20 }}>
      <SectionTitle sub="Generá cláusulas modelo basadas en mejores prácticas y consultá interpretaciones normativas">
        Generador de Cláusulas & Asistente Normativo
      </SectionTitle>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        {/* Generador */}
        <Card>
          <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:14 }}>
            ✍️ Asistente de redacción
          </div>
          <div style={{ display:"grid",gap:12,marginBottom:14 }}>
            <div>
              <label style={{ fontSize:12,fontWeight:700,color:"var(--slate)",display:"block",marginBottom:5 }}>Sector / Actividad *</label>
              <Input value={sector} onChange={e=>setSector(e.target.value)}
                placeholder="Ej: Tecnología, Logística, Educación..." style={{ width:"100%" }}/>
            </div>
            <div>
              <label style={{ fontSize:12,fontWeight:700,color:"var(--slate)",display:"block",marginBottom:5 }}>Tipo de cláusula *</label>
              <select value={tipo} onChange={e=>setTipo(e.target.value)}
                style={{ width:"100%",padding:"10px 12px",borderRadius:8,border:"1.5px solid var(--border)",fontSize:13 }}>
                <option value="">Seleccionar tipo...</option>
                {TIPOS_CLAUSULA.map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize:12,fontWeight:700,color:"var(--slate)",display:"block",marginBottom:5 }}>Contexto de la negociación</label>
              <textarea value={contexto} onChange={e=>setContexto(e.target.value)} rows={3}
                placeholder="Empresa, cantidad de empleados, modalidad, región, situación actual..."
                style={{ width:"100%",padding:"10px 12px",borderRadius:8,border:"1.5px solid var(--border)",
                  fontSize:13,resize:"vertical",fontFamily:"'DM Sans',sans-serif" }}/>
            </div>
            <label style={{ display:"flex",alignItems:"center",gap:8,cursor:"pointer",userSelect:"none" }}>
              <input type="checkbox" checked={innovacion} onChange={e=>setInnovacion(e.target.checked)}
                style={{ width:16,height:16,accentColor:"var(--blue)" }}/>
              <span style={{ fontSize:13,color:"var(--slate)",fontWeight:500 }}>🤖 Incorporar tecnología / innovación (IA, robótica, automatización)</span>
            </label>
          </div>
          <Btn onClick={handleGenerar} disabled={loading||!sector||!tipo} style={{ width:"100%",justifyContent:"center",padding:"11px 0" }}>
            {loading?"Generando...":"✦ Generar cláusula modelo"}
          </Btn>
          {loading && <Spinner/>}
          {resultado && <AIBox text={resultado}/>}
        </Card>

        {/* Consultas normativas */}
        <Card>
          <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:14 }}>
            🔍 Interpretación proactiva de normas
          </div>
          <div style={{ background:"var(--blue-light)",borderRadius:10,padding:14,marginBottom:14,border:"1px solid #c7d8f7" }}>
            <p style={{ fontSize:13,color:"#1e40af",lineHeight:1.6 }}>
              Consultá sobre la interpretación de cláusulas, aplicación de la LCT, conflictos normativos o cualquier duda sobre derechos y obligaciones convencionales.
            </p>
          </div>
          <div style={{ display:"flex",gap:8,marginBottom:10 }}>
            <Input value={query} onChange={e=>setQuery(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&handleConsulta()}
              placeholder="Ej: ¿Qué prevalece ante conflicto entre CCT y LCT?" style={{ flex:1 }}/>
            <Btn onClick={handleConsulta} disabled={loadingC||!query.trim()}>
              {loadingC?"...":"Consultar"}
            </Btn>
          </div>
          <div style={{ marginBottom:8 }}>
            <div style={{ fontSize:11,fontWeight:700,color:"var(--muted)",marginBottom:6 }}>CONSULTAS FRECUENTES</div>
            {["¿Cuándo aplica el principio de irrenunciabilidad?",
              "¿Cómo se interpreta una cláusula ambigua?",
              "¿Qué pasa si el CCT y el contrato individual se contradicen?",
              "¿Es válida una cláusula que reduce beneficios de la LCT?",
            ].map(q=>(
              <button key={q} onClick={()=>setQuery(q)}
                style={{ display:"block",width:"100%",textAlign:"left",fontSize:12,color:"var(--blue)",
                  background:"none",border:"none",cursor:"pointer",padding:"5px 0",
                  borderBottom:"1px solid var(--surface)" }}>
                → {q}
              </button>
            ))}
          </div>
          {loadingC && <Spinner/>}
          {respConsulta && <AIBox text={respConsulta}/>}
        </Card>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 5 – COMPLIANCE & CONFLICTOS
═══════════════════════════════════════════════════════════════ */
function Compliance() {
  const [reclamos, setReclamos] = useState(RECLAMOS);
  const [nuevoReclamo, setNuevoReclamo] = useState({ convenio:"", tipo:"Individual", descripcion:"", prioridad:"Media" });
  const [analisisIA, setAnalisisIA] = useState("");
  const [loadingIA, setLoadingIA]   = useState(false);
  const [filterEst, setFilterEst]   = useState("");

  const filtrados = reclamos.filter(r=>!filterEst||r.estado===filterEst);

  function addReclamo() {
    if (!nuevoReclamo.convenio||!nuevoReclamo.descripcion) return;
    setReclamos(r=>[...r,{ ...nuevoReclamo, id:Date.now(), estado:"Pendiente", fecha:new Date().toLocaleDateString("es-AR") }]);
    setNuevoReclamo({ convenio:"",tipo:"Individual",descripcion:"",prioridad:"Media" });
  }

  async function handleMapaRiesgos() {
    setLoadingIA(true); setAnalisisIA("");
    const resumen = reclamos.map(r=>`${r.convenio} | ${r.tipo} | ${r.descripcion} | ${r.estado} | Prioridad:${r.prioridad}`).join("\n");
    const sys = `Sos abogado laboralista y compliance officer especialista en Argentina. Analizás reclamos y riesgos normativos para elaborar mapas de riesgo y recomendaciones preventivas.`;
    const msg = `Analizá los siguientes reclamos registrados en el sistema:\n\n${resumen}\n\nElaborá:\n1. Mapa de riesgos normativos por sector/convenio\n2. Reclamos de mayor impacto legal y económico\n3. Patrones identificados (reclamos recurrentes)\n4. Recomendaciones preventivas concretas\n5. Prioridades de acción inmediata`;
    setAnalisisIA(await callClaude(sys,msg));
    setLoadingIA(false);
  }

  const totalReclamos = reclamos.length;
  const pendientes = reclamos.filter(r=>r.estado==="Pendiente").length;
  const enProceso  = reclamos.filter(r=>r.estado==="En proceso").length;
  const resueltos  = reclamos.filter(r=>r.estado==="Resuelto").length;

  return (
    <div style={{ display:"grid",gap:20 }}>
      <SectionTitle sub="Seguimiento de reclamos, auditoría y mapa de riesgos normativos">
        Gestión de Conflictos & Compliance
      </SectionTitle>

      {/* KPIs */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12 }}>
        {[
          { lbl:"Total reclamos",  val:totalReclamos, color:"var(--blue)",  bg:"var(--blue-light)" },
          { lbl:"Pendientes",      val:pendientes,    color:"var(--amber)", bg:"var(--amber-light)" },
          { lbl:"En proceso",      val:enProceso,     color:"var(--blue)",  bg:"var(--blue-light)" },
          { lbl:"Resueltos",       val:resueltos,     color:"var(--green)", bg:"var(--green-light)" },
        ].map(k=>(
          <Card key={k.lbl} style={{ background:k.bg,border:`1px solid ${k.bg}`,padding:16 }}>
            <div style={{ fontSize:28,fontWeight:800,color:k.color }}>{k.val}</div>
            <div style={{ fontSize:12,color:k.color,opacity:.75,fontWeight:600,marginTop:2 }}>{k.lbl}</div>
          </Card>
        ))}
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 380px",gap:16 }}>
        {/* Lista de reclamos */}
        <div style={{ display:"grid",gap:14,alignContent:"start" }}>
          <Card>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:8 }}>
              <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1 }}>
                📋 Registro de reclamos
              </div>
              <select value={filterEst} onChange={e=>setFilterEst(e.target.value)}
                style={{ padding:"7px 10px",borderRadius:7,border:"1px solid var(--border)",fontSize:12 }}>
                <option value="">Todos</option>
                {["Pendiente","En proceso","Resuelto"].map(e=><option key={e}>{e}</option>)}
              </select>
            </div>

            {filtrados.map(r=>(
              <div key={r.id} style={{ padding:"12px 14px",borderRadius:9,marginBottom:8,
                border:"1px solid var(--border)",background:"var(--white)",
                borderLeft:`3px solid ${r.prioridad==="Alta"?"var(--red)":r.prioridad==="Media"?"var(--amber)":"var(--green)"}` }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10 }}>
                  <div>
                    <div style={{ fontWeight:600,fontSize:13,color:"var(--ink)" }}>{r.descripcion}</div>
                    <div style={{ fontSize:11,color:"var(--muted)",marginTop:3 }}>
                      {r.convenio} · {r.tipo} · 📅 {r.fecha}
                    </div>
                  </div>
                  <div style={{ display:"flex",gap:6,flexShrink:0,flexWrap:"wrap" }}>
                    <Badge label={r.estado} scheme={RECLAMO_STATUS[r.estado]}/>
                    <span style={{ fontSize:11,padding:"3px 8px",borderRadius:20,fontWeight:700,
                      background:r.prioridad==="Alta"?"var(--red-light)":r.prioridad==="Media"?"var(--amber-light)":"var(--green-light)",
                      color:r.prioridad==="Alta"?"var(--red)":r.prioridad==="Media"?"var(--amber)":"var(--green)" }}>
                      {r.prioridad}
                    </span>
                  </div>
                </div>
                <div style={{ display:"flex",gap:6,marginTop:8 }}>
                  {["En proceso","Resuelto"].map(est=>(
                    <button key={est} onClick={()=>setReclamos(rs=>rs.map(x=>x.id===r.id?{...x,estado:est}:x))}
                      style={{ fontSize:11,padding:"3px 10px",borderRadius:6,border:"1px solid var(--border)",
                        background:"var(--surface)",color:"var(--slate)",cursor:"pointer",fontWeight:500 }}>
                      → {est}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </Card>

          <Card>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:12 }}>
              ➕ Nuevo reclamo
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10 }}>
              <select value={nuevoReclamo.convenio} onChange={e=>setNuevoReclamo(p=>({...p,convenio:e.target.value}))}
                style={{ padding:"9px 10px",borderRadius:8,border:"1.5px solid var(--border)",fontSize:12 }}>
                <option value="">Seleccionar convenio</option>
                {CONVENIOS.map(c=><option key={c.id}>{c.nombre}</option>)}
              </select>
              <select value={nuevoReclamo.tipo} onChange={e=>setNuevoReclamo(p=>({...p,tipo:e.target.value}))}
                style={{ padding:"9px 10px",borderRadius:8,border:"1.5px solid var(--border)",fontSize:12 }}>
                <option>Individual</option><option>Colectivo</option>
              </select>
              <select value={nuevoReclamo.prioridad} onChange={e=>setNuevoReclamo(p=>({...p,prioridad:e.target.value}))}
                style={{ padding:"9px 10px",borderRadius:8,border:"1.5px solid var(--border)",fontSize:12 }}>
                <option>Alta</option><option>Media</option><option>Baja</option>
              </select>
            </div>
            <textarea value={nuevoReclamo.descripcion} onChange={e=>setNuevoReclamo(p=>({...p,descripcion:e.target.value}))}
              placeholder="Descripción del reclamo..." rows={2}
              style={{ width:"100%",padding:"9px 12px",borderRadius:8,border:"1.5px solid var(--border)",
                fontSize:12,resize:"none",fontFamily:"'DM Sans',sans-serif",marginBottom:10 }}/>
            <Btn onClick={addReclamo} variant="ghost" style={{ width:"100%",justifyContent:"center" }}>
              Registrar reclamo
            </Btn>
          </Card>
        </div>

        {/* Sidebar: mapa de riesgos */}
        <div style={{ display:"grid",gap:14,alignContent:"start" }}>
          <Card>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:12 }}>
              🗺️ Mapa de riesgos normativos
            </div>
            <div style={{ display:"grid",gap:8,marginBottom:14 }}>
              {CONVENIOS.map(c=>{
                const rc = reclamos.filter(r=>r.convenio.includes(c.sindicato)||r.convenio===c.nombre);
                const nivel = rc.length===0?"Bajo":rc.length===1?"Medio":"Alto";
                const colores = { Bajo:"var(--green)", Medio:"var(--amber)", Alto:"var(--red)" };
                const bgs     = { Bajo:"var(--green-light)", Medio:"var(--amber-light)", Alto:"var(--red-light)" };
                return (
                  <div key={c.id} style={{ padding:"10px 12px",borderRadius:8,background:bgs[nivel],
                    border:`1px solid ${bgs[nivel]}`,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                    <div>
                      <div style={{ fontSize:12,fontWeight:600,color:"var(--ink)" }}>{c.sector}</div>
                      <div style={{ fontSize:11,color:"var(--muted)" }}>{rc.length} reclamo{rc.length!==1?"s":""}</div>
                    </div>
                    <span style={{ fontWeight:800,fontSize:12,color:colores[nivel] }}>● {nivel}</span>
                  </div>
                );
              })}
            </div>
            <Btn onClick={handleMapaRiesgos} disabled={loadingIA} style={{ width:"100%",justifyContent:"center" }} variant="danger">
              {loadingIA?"Analizando...":"✦ Análisis de riesgos con IA"}
            </Btn>
            {loadingIA && <Spinner/>}
            {analisisIA && <AIBox text={analisisIA}/>}
          </Card>

          <Card>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:10 }}>
              📤 Evidencia objetiva
            </div>
            <p style={{ fontSize:12,color:"var(--slate)",lineHeight:1.6,marginBottom:12 }}>
              Exportá informes técnicos para inspecciones laborales o presentaciones judiciales.
            </p>
            {["Informe de reclamos pendientes","Auditoría de liquidaciones","Reporte de compliance","Historial de convenios"].map(inf=>(
              <div key={inf} style={{ padding:"8px 10px",borderRadius:7,marginBottom:6,
                background:"var(--surface)",border:"1px solid var(--border)",
                display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                <span style={{ fontSize:12,color:"var(--slate)" }}>📄 {inf}</span>
                <button style={{ fontSize:11,padding:"3px 8px",borderRadius:6,background:"none",
                  border:"1px solid var(--border)",color:"var(--blue)",cursor:"pointer",fontWeight:600 }}>
                  Exportar
                </button>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   LAYOUT PRINCIPAL
═══════════════════════════════════════════════════════════════ */
const NAV_ITEMS = [
  { id:"panel",      icon:"⊞", label:"Panel de Control" },
  { id:"comparador", icon:"⇄", label:"Comparador" },
  { id:"simulador",  icon:"◎", label:"Simulador" },
  { id:"clausulas",  icon:"✦", label:"Cláusulas" },
  { id:"compliance", icon:"⚖", label:"Compliance" },
];

export default function App() {
  const [page, setPage] = useState("panel");

  const PAGES = {
    panel:      <PanelControl/>,
    comparador: <Comparador/>,
    simulador:  <SimuladorNegociacion/>,
    clausulas:  <GeneradorClausulas/>,
    compliance: <Compliance/>,
  };

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div style={{ display:"flex", minHeight:"100vh", background:"var(--surface)", fontFamily:"'DM Sans',sans-serif" }}>
        
        {/* Sidebar */}
        <div style={{ width:220, background:"var(--ink2)", display:"flex", flexDirection:"column",
          flexShrink:0, position:"sticky", top:0, height:"100vh" }}>
          {/* Logo */}
          <div style={{ padding:"22px 20px 18px", borderBottom:"1px solid rgba(255,255,255,.08)" }}>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:20, color:"#fff", letterSpacing:-.5 }}>SiGeC</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,.4)", marginTop:3, lineHeight:1.4, letterSpacing:.5 }}>
              GESTIÓN INTEGRAL<br/>DE CONVENIOS
            </div>
          </div>

          {/* Nav */}
          <nav style={{ padding:"12px 10px", flex:1 }}>
            {NAV_ITEMS.map((item,i)=>(
              <button key={item.id} onClick={()=>setPage(item.id)}
                style={{
                  display:"flex", alignItems:"center", gap:10, width:"100%",
                  padding:"10px 12px", borderRadius:9, marginBottom:3, border:"none",
                  background: page===item.id ? "rgba(26,86,219,.9)" : "transparent",
                  color: page===item.id ? "#fff" : "rgba(255,255,255,.55)",
                  cursor:"pointer", fontSize:13, fontWeight: page===item.id?600:400,
                  transition:"all .15s", textAlign:"left",
                  animationDelay:`${i*0.05}s`
                }}>
                <span style={{ fontSize:15, opacity: page===item.id?1:.7 }}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Footer sidebar */}
          <div style={{ padding:"14px 16px", borderTop:"1px solid rgba(255,255,255,.08)" }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,.3)", lineHeight:1.6 }}>
              v2.0 · IA integrada<br/>
              <span style={{ color:"rgba(52,211,153,.8)" }}>● Sistema activo</span>
            </div>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          {/* Topbar */}
          <div style={{ background:"var(--white)", borderBottom:"1px solid var(--border)",
            padding:"14px 28px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:18, color:"var(--ink)", fontWeight:400 }}>
                {NAV_ITEMS.find(n=>n.id===page)?.label}
              </h1>
              <p style={{ fontSize:12, color:"var(--muted)", marginTop:1 }}>
                Sistema de Gestión Integral de Convenios Colectivos de Trabajo
              </p>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <span style={{ fontSize:12, color:"var(--muted)" }}>
                📅 {new Date().toLocaleDateString("es-AR",{day:"2-digit",month:"long",year:"numeric"})}
              </span>
              <div style={{ width:34,height:34,borderRadius:"50%",
                background:"linear-gradient(135deg,var(--blue),#7c3aed)",
                display:"flex",alignItems:"center",justifyContent:"center",
                color:"#fff",fontSize:13,fontWeight:700 }}>D</div>
            </div>
          </div>

          {/* Page content */}
          <div style={{ flex:1, overflowY:"auto", padding:"24px 28px" }} key={page} className="fade-up">
            {PAGES[page]}
          </div>
        </div>
      </div>
    </>
  );
}
