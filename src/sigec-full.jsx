import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   DATOS
═══════════════════════════════════════════════════════════════ */
const CONVENIOS = [
  {
    id: 1, nombre: "CCT 130/75 – Comercio", sindicato: "FAECYS", empresa: "CAME",
    sector: "Comercio", rama: "Retail", jurisdiccion: "Nacional",
    vigencia: "2024-03-01", vencimiento: "2025-02-28", estado: "Vigente",
    cumplimiento: 94, version: "v3.2",
    clausulas: [
      { tipo: "Salario Básico", detalle: "Cat A: $350.000 / Cat B: $420.000 / Cat C: $510.000", valor: 350000 },
      { tipo: "Jornada", detalle: "8 hs diarias, 48 hs semanales", valor: 48 },
      { tipo: "Horas extra", detalle: "50% hábiles, 100% feriados" },
      { tipo: "Vacaciones", detalle: "14 días (hasta 5 años); 21 días (5-10 años)", valor: 14 },
      { tipo: "Licencia por enfermedad", detalle: "3 meses con goce de sueldo" },
      { tipo: "Antigüedad", detalle: "1% por año sobre básico", valor: 1 },
      { tipo: "Zona desfavorable", detalle: "No aplica", valor: 0 },
    ],
    historial: ["v1.0 – 1975", "v2.1 – 2018", "v3.0 – 2022", "v3.2 – 2024"],
  },
  {
    id: 2, nombre: "CCT 260/75 – Construcción", sindicato: "UOCRA", empresa: "CAMARCO",
    sector: "Construcción", rama: "Obra civil", jurisdiccion: "Nacional",
    vigencia: "2024-01-01", vencimiento: "2024-12-31", estado: "En renovación",
    cumplimiento: 78, version: "v2.8",
    clausulas: [
      { tipo: "Salario Básico", detalle: "Oficial: $480.000 / Medio oficial: $380.000 / Ayudante: $310.000", valor: 480000 },
      { tipo: "Jornada", detalle: "9 hs diarias en obra", valor: 45 },
      { tipo: "Horas extra", detalle: "100% recargo siempre" },
      { tipo: "Vacaciones", detalle: "12 días (1-3 años); 18 días (3-10 años)", valor: 12 },
      { tipo: "Licencia por enfermedad", detalle: "1 a 3 meses según antigüedad" },
      { tipo: "Antigüedad", detalle: "0.5% por año sobre básico", valor: 0.5 },
      { tipo: "Zona desfavorable", detalle: "15% adicional Patagonia", valor: 15 },
    ],
    historial: ["v1.0 – 1975", "v2.0 – 2010", "v2.5 – 2020", "v2.8 – 2024"],
  },
  {
    id: 3, nombre: "CCT 122/75 – Gastronómicos", sindicato: "UTHGRA", empresa: "FEHGRA",
    sector: "Gastronomía", rama: "Hotelería y Restaurantes", jurisdiccion: "Nacional",
    vigencia: "2024-06-01", vencimiento: "2025-05-31", estado: "Vigente",
    cumplimiento: 89, version: "v4.1",
    clausulas: [
      { tipo: "Salario Básico", detalle: "Recepcionista: $390.000 / Mozo: $340.000 / Cocinero: $460.000", valor: 390000 },
      { tipo: "Jornada", detalle: "8 hs con rotación de turnos", valor: 48 },
      { tipo: "Horas extra", detalle: "50% hábiles, 100% fines de semana y feriados" },
      { tipo: "Vacaciones", detalle: "15 días (hasta 5 años); 21 días (5-10 años)", valor: 15 },
      { tipo: "Licencia por enfermedad", detalle: "Hasta 6 meses con goce total" },
      { tipo: "Antigüedad", detalle: "1% por año sobre básico", valor: 1 },
      { tipo: "Zona desfavorable", detalle: "No aplica", valor: 0 },
    ],
    historial: ["v1.0 – 1975", "v3.0 – 2015", "v4.0 – 2022", "v4.1 – 2024"],
  },
  {
    id: 4, nombre: "CCT 201/92 – Metalúrgicos", sindicato: "UOM", empresa: "ADIMRA",
    sector: "Metalurgia", rama: "Manufactura", jurisdiccion: "Nacional",
    vigencia: "2023-11-01", vencimiento: "2024-10-31", estado: "Vencido",
    cumplimiento: 61, version: "v5.0",
    clausulas: [
      { tipo: "Salario Básico", detalle: "Op. Calificado: $520.000 / Operario: $410.000 / Aprendiz: $280.000", valor: 520000 },
      { tipo: "Jornada", detalle: "8 hs, posibilidad 2 turnos", valor: 48 },
      { tipo: "Horas extra", detalle: "50% primeras 2 hs, 100% siguientes y feriados" },
      { tipo: "Vacaciones", detalle: "14 días (hasta 5 años); 21 días (5-10 años)", valor: 14 },
      { tipo: "Licencia por enfermedad", detalle: "3 meses, prorrogables a 6" },
      { tipo: "Antigüedad", detalle: "1% por año sobre básico", valor: 1 },
      { tipo: "Zona desfavorable", detalle: "10% adicional zona sur", valor: 10 },
    ],
    historial: ["v1.0 – 1992", "v3.0 – 2008", "v4.5 – 2019", "v5.0 – 2023"],
  },
];

const RECLAMOS = [
  { id: 1, tipo: "Individual", descripcion: "Reclamo por horas extra no abonadas", convenio: "CCT 130/75", estado: "En proceso", fecha: "2025-01-15", area: "Liquidaciones" },
  { id: 2, tipo: "Colectivo", descripcion: "Impugnación de encuadramiento categoría C", convenio: "CCT 201/92", estado: "Resuelto", fecha: "2024-11-20", area: "RRHH" },
  { id: 3, tipo: "Individual", descripcion: "Diferencias en cálculo de vacaciones", convenio: "CCT 122/75", estado: "Pendiente", fecha: "2025-02-03", area: "Legal" },
  { id: 4, tipo: "Colectivo", descripcion: "Falta de pago zona desfavorable", convenio: "CCT 260/75", estado: "En proceso", fecha: "2025-02-18", area: "Finanzas" },
];

const ESTADO_COLORS = {
  Vigente: { bg: "#dcfce7", text: "#15803d", dot: "#22c55e", border: "#86efac" },
  "En renovación": { bg: "#fef9c3", text: "#854d0e", dot: "#eab308", border: "#fde047" },
  Vencido: { bg: "#fee2e2", text: "#991b1b", dot: "#ef4444", border: "#fca5a5" },
};

/* ═══════════════════════════════════════════════════════════════
   CLAUDE API
═══════════════════════════════════════════════════════════════ */
async function callClaude(system, user, maxTokens = 1000) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: maxTokens,
      system,
      messages: [{ role: "user", content: user }],
    }),
  });
  const data = await res.json();
  return data.content?.map(b => b.text || "").join("") || "Error al obtener respuesta.";
}

/* ═══════════════════════════════════════════════════════════════
   SHARED COMPONENTS
═══════════════════════════════════════════════════════════════ */
function Badge({ estado, small }) {
  const c = ESTADO_COLORS[estado] || { bg: "#f3f4f6", text: "#374151", dot: "#9ca3af", border: "#e5e7eb" };
  return (
    <span style={{
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      borderRadius: 20, padding: small ? "2px 8px" : "4px 12px",
      fontSize: small ? 11 : 12, fontWeight: 700,
      display: "inline-flex", alignItems: "center", gap: 5
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot }} />
      {estado}
    </span>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 16, padding: 24,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
      border: "1px solid #f1f5f9", ...style
    }}>
      {children}
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <h2 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a", margin: 0, letterSpacing: -0.3 }}>{children}</h2>
      {sub && <p style={{ fontSize: 12, color: "#94a3b8", margin: "4px 0 0", fontWeight: 500 }}>{sub}</p>}
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "20px 0", color: "#64748b", fontSize: 13 }}>
      <div style={{
        width: 20, height: 20, borderRadius: "50%",
        border: "2px solid #e2e8f0", borderTop: "2px solid #1d4ed8",
        animation: "spin 0.7s linear infinite", flexShrink: 0
      }} />
      Analizando con IA...
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function KpiCard({ icon, label, value, sub, color = "#1d4ed8", bg = "#eff6ff" }) {
  return (
    <div style={{
      background: bg, borderRadius: 14, padding: "18px 20px",
      border: `1px solid ${bg === "#eff6ff" ? "#bfdbfe" : bg === "#dcfce7" ? "#86efac" : bg === "#fef9c3" ? "#fde047" : "#fca5a5"}`,
      display: "flex", flexDirection: "column", gap: 6
    }}>
      <div style={{ fontSize: 22 }}>{icon}</div>
      <div style={{ fontSize: 26, fontWeight: 900, color, letterSpacing: -1 }}>{value}</div>
      <div style={{ fontSize: 13, fontWeight: 700, color }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color, opacity: 0.7 }}>{sub}</div>}
    </div>
  );
}

function AiResult({ text, title }) {
  if (!text) return null;
  return (
    <div style={{
      marginTop: 16, background: "#f8fafc", borderRadius: 12, padding: 18,
      border: "1px solid #e2e8f0", fontSize: 13, color: "#1e293b",
      lineHeight: 1.8, whiteSpace: "pre-wrap"
    }}>
      {title && <div style={{ fontWeight: 800, color: "#1d4ed8", marginBottom: 10, fontSize: 14 }}>{title}</div>}
      {text}
    </div>
  );
}

function AiButton({ onClick, loading, disabled, label, color = "#1d4ed8" }) {
  const bg = disabled ? "#e2e8f0" : loading
    ? "#93c5fd"
    : `linear-gradient(135deg, ${color}, ${color}dd)`;
  return (
    <button onClick={onClick} disabled={loading || disabled}
      style={{
        padding: "11px 22px", borderRadius: 10, fontSize: 13, fontWeight: 700,
        background: bg, color: disabled ? "#94a3b8" : "#fff",
        border: "none", cursor: disabled || loading ? "default" : "pointer",
        display: "inline-flex", alignItems: "center", gap: 8, transition: "opacity 0.15s"
      }}>
      {loading ? <><span style={{ width: 14, height: 14, border: "2px solid #fff4", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> Procesando...</> : label}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 1 – PANEL DE CONTROL
═══════════════════════════════════════════════════════════════ */
function PanelControl() {
  const [search, setSearch] = useState("");
  const [filterSector, setFilterSector] = useState("Todos");
  const [filterEstado, setFilterEstado] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const [aiAnswer, setAiAnswer] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const sectores = ["Todos", ...new Set(CONVENIOS.map(c => c.sector))];
  const estados = ["Todos", "Vigente", "En renovación", "Vencido"];

  const filtered = CONVENIOS.filter(c => {
    const matchSearch = !search || c.nombre.toLowerCase().includes(search.toLowerCase()) ||
      c.sindicato.toLowerCase().includes(search.toLowerCase()) ||
      c.sector.toLowerCase().includes(search.toLowerCase());
    const matchSector = filterSector === "Todos" || c.sector === filterSector;
    const matchEstado = filterEstado === "Todos" || c.estado === filterEstado;
    return matchSearch && matchSector && matchEstado;
  });

  const vencenProximo = CONVENIOS.filter(c => {
    const dias = Math.ceil((new Date(c.vencimiento) - new Date()) / 86400000);
    return dias > 0 && dias <= 90;
  });

  async function handleQuery() {
    if (!selected || !query.trim()) return;
    setLoading(true); setAiAnswer("");
    const ctx = selected.clausulas.map(c => `${c.tipo}: ${c.detalle}`).join("\n");
    const resp = await callClaude(
      "Sos experto en derecho laboral argentino y CCT. Respondé en español, claro y preciso. Si no está en el convenio, indicalo.",
      `Convenio: ${selected.nombre}\nVigencia: ${selected.vigencia} – ${selected.vencimiento}\nCláusulas:\n${ctx}\n\nPregunta: ${query}`
    );
    setAiAnswer(resp); setLoading(false);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", gap: 14 }}>
        <KpiCard icon="📋" label="Total CCT" value={CONVENIOS.length} bg="#eff6ff" color="#1d4ed8" />
        <KpiCard icon="✅" label="Vigentes" value={CONVENIOS.filter(c => c.estado === "Vigente").length} bg="#dcfce7" color="#15803d" />
        <KpiCard icon="🔄" label="En renovación" value={CONVENIOS.filter(c => c.estado === "En renovación").length} bg="#fef9c3" color="#854d0e" />
        <KpiCard icon="⚠️" label="Vencidos" value={CONVENIOS.filter(c => c.estado === "Vencido").length} bg="#fee2e2" color="#991b1b" />
        <KpiCard icon="🔔" label="Vencen en 90 días" value={vencenProximo.length} bg="#faf5ff" color="#7c3aed" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Buscador + biblioteca */}
        <Card>
          <SectionTitle sub="Filtrá por sindicato, sector, estado o texto libre">🔎 Buscador Universal de CCT</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por nombre, sindicato, sector..."
              style={{ padding: "10px 14px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box" }} />
            <div style={{ display: "flex", gap: 8 }}>
              <select value={filterSector} onChange={e => setFilterSector(e.target.value)}
                style={{ flex: 1, padding: "9px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 12, background: "#fff" }}>
                {sectores.map(s => <option key={s}>{s}</option>)}
              </select>
              <select value={filterEstado} onChange={e => setFilterEstado(e.target.value)}
                style={{ flex: 1, padding: "9px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 12, background: "#fff" }}>
                {estados.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 340, overflowY: "auto" }}>
            {filtered.length === 0 && <p style={{ color: "#94a3b8", fontSize: 13, textAlign: "center", padding: 20 }}>Sin resultados</p>}
            {filtered.map(c => (
              <div key={c.id} onClick={() => { setSelected(c); setAiAnswer(""); }}
                style={{
                  padding: "12px 14px", borderRadius: 10, cursor: "pointer",
                  border: `2px solid ${selected?.id === c.id ? "#1d4ed8" : "#f1f5f9"}`,
                  background: selected?.id === c.id ? "#eff6ff" : "#fafafa",
                  transition: "all 0.15s"
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: "#0f172a" }}>{c.nombre}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{c.sindicato} · {c.sector} · {c.jurisdiccion}</div>
                  </div>
                  <Badge estado={c.estado} small />
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 6, fontSize: 11, color: "#94a3b8" }}>
                  <span>📅 Vence: {c.vencimiento}</span>
                  <span>📄 {c.version}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Alertas de vencimiento */}
          <Card>
            <SectionTitle sub="Próximas renovaciones y cambios normativos">🔔 Alertas de Vencimiento</SectionTitle>
            {CONVENIOS.map(c => {
              const dias = Math.ceil((new Date(c.vencimiento) - new Date()) / 86400000);
              const urgente = dias <= 30 && dias > 0;
              const proximo = dias > 30 && dias <= 90;
              const vencido = dias <= 0;
              if (!urgente && !proximo && !vencido) return null;
              return (
                <div key={c.id} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
                  borderRadius: 9, marginBottom: 6,
                  background: vencido ? "#fee2e2" : urgente ? "#fef9c3" : "#f0f9ff",
                  border: `1px solid ${vencido ? "#fca5a5" : urgente ? "#fde047" : "#bae6fd"}`
                }}>
                  <span style={{ fontSize: 16 }}>{vencido ? "🚨" : urgente ? "⚡" : "📆"}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{c.nombre}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>Vence: {c.vencimiento}</div>
                  </div>
                  <span style={{
                    fontSize: 11, fontWeight: 800,
                    color: vencido ? "#991b1b" : urgente ? "#854d0e" : "#1d4ed8"
                  }}>
                    {vencido ? `Vencido hace ${Math.abs(dias)}d` : `${dias}d`}
                  </span>
                </div>
              );
            })}
            {CONVENIOS.every(c => {
              const d = Math.ceil((new Date(c.vencimiento) - new Date()) / 86400000);
              return d > 90;
            }) && <p style={{ color: "#94a3b8", fontSize: 12, textAlign: "center" }}>Sin vencimientos próximos</p>}
          </Card>

          {/* KPI Cumplimiento */}
          <Card>
            <SectionTitle sub="Indicador de cumplimiento de obligaciones convencionales">📊 Estado de Cumplimiento</SectionTitle>
            {CONVENIOS.map(c => (
              <div key={c.id} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, color: "#374151" }}>{c.nombre.split("–")[1]?.trim()}</span>
                  <span style={{ fontWeight: 800, color: c.cumplimiento >= 90 ? "#15803d" : c.cumplimiento >= 75 ? "#854d0e" : "#991b1b" }}>
                    {c.cumplimiento}%
                  </span>
                </div>
                <div style={{ background: "#f1f5f9", borderRadius: 6, height: 8, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", borderRadius: 6, transition: "width 0.6s ease",
                    width: `${c.cumplimiento}%`,
                    background: c.cumplimiento >= 90 ? "#22c55e" : c.cumplimiento >= 75 ? "#eab308" : "#ef4444"
                  }} />
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* Consulta IA */}
      {selected && (
        <Card>
          <SectionTitle sub={`Consultá sobre ${selected.nombre}`}>🤖 Consulta con IA sobre el convenio seleccionado</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 8 }}>CLÁUSULAS DEL CONVENIO</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {selected.clausulas.map((cl, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, padding: "8px 12px", background: "#f8fafc", borderRadius: 8, fontSize: 12 }}>
                    <span style={{ fontWeight: 700, color: "#1d4ed8", minWidth: 120 }}>{cl.tipo}</span>
                    <span style={{ color: "#374151" }}>{cl.detalle}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 8 }}>HISTORIAL DE VERSIONES</div>
              {selected.historial.map((h, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", background: i === selected.historial.length - 1 ? "#eff6ff" : "#f8fafc", borderRadius: 8, marginBottom: 5, fontSize: 12 }}>
                  <span style={{ color: "#1d4ed8" }}>📄</span>
                  <span style={{ color: "#374151", fontWeight: i === selected.historial.length - 1 ? 700 : 400 }}>{h}</span>
                  {i === selected.historial.length - 1 && <span style={{ marginLeft: "auto", fontSize: 10, background: "#1d4ed8", color: "#fff", borderRadius: 10, padding: "1px 7px" }}>ACTUAL</span>}
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && handleQuery()}
              placeholder="Ej: ¿Cuánto cobra un oficial con 10 años de antigüedad?"
              style={{ flex: 1, padding: "10px 14px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, outline: "none" }} />
            <AiButton onClick={handleQuery} loading={loading} disabled={!query.trim()} label="✦ Consultar" />
          </div>
          {loading && <Spinner />}
          <AiResult text={aiAnswer} />
        </Card>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 2 – COMPARADOR
═══════════════════════════════════════════════════════════════ */
function ComparadorConvenios() {
  const [convA, setConvA] = useState(null);
  const [convB, setConvB] = useState(null);
  const [analisis, setAnalisis] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("clausulas");

  async function handleAnalizar() {
    if (!convA || !convB) return;
    setLoading(true); setAnalisis("");
    const fmt = c => `${c.nombre}\nSector: ${c.sector}\nEstado: ${c.estado}\n${c.clausulas.map(cl => `  ${cl.tipo}: ${cl.detalle}`).join("\n")}`;
    const resp = await callClaude(
      "Sos experto en derecho laboral y CCT argentinos. Comparás convenios de forma objetiva, identificando ventajas, brechas y recomendaciones. Usás formato estructurado.",
      `Comparar estos dos CCT:\n\n--- A ---\n${fmt(convA)}\n\n--- B ---\n${fmt(convB)}\n\nAnalizá: diferencias salariales, jornada, beneficios, antigüedad, vacaciones. Indicá cuál favorece más al trabajador en cada punto. Identificá desvíos de encuadramiento o riesgos.`,
      1200
    );
    setAnalisis(resp); setLoading(false);
  }

  const allTipos = convA ? convA.clausulas.map(c => c.tipo) : [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Selector */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[{ label: "Convenio A", val: convA, set: setConvA, other: convB, accent: "#1d4ed8", bgSel: "#eff6ff" },
          { label: "Convenio B", val: convB, set: setConvB, other: convA, accent: "#059669", bgSel: "#f0fdf4" }].map(({ label, val, set, other, accent, bgSel }) => (
          <Card key={label}>
            <div style={{ fontSize: 12, fontWeight: 800, color: accent, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>{label}</div>
            {CONVENIOS.map(c => (
              <div key={c.id} onClick={() => other?.id !== c.id && set(c)}
                style={{
                  padding: "10px 12px", borderRadius: 9, cursor: other?.id === c.id ? "not-allowed" : "pointer",
                  opacity: other?.id === c.id ? 0.35 : 1,
                  border: `2px solid ${val?.id === c.id ? accent : "#f1f5f9"}`,
                  background: val?.id === c.id ? bgSel : "#fafafa",
                  marginBottom: 7, transition: "all 0.15s"
                }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#0f172a" }}>{c.nombre}</div>
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{c.sindicato} · {c.sector}</div>
                <div style={{ marginTop: 5 }}><Badge estado={c.estado} small /></div>
              </div>
            ))}
          </Card>
        ))}
      </div>

      {convA && convB && (
        <>
          {/* Headers seleccionados */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[{ c: convA, color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe" },
              { c: convB, color: "#059669", bg: "#f0fdf4", border: "#86efac" }].map(({ c, color, bg, border }) => (
              <div key={c.id} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 12, padding: "14px 16px" }}>
                <div style={{ fontWeight: 800, fontSize: 14, color }}>{c.nombre}</div>
                <div style={{ fontSize: 12, color: "#374151", marginTop: 4 }}>{c.sindicato} · {c.sector} · <Badge estado={c.estado} small /></div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>Cumplimiento: <strong style={{ color }}>{c.cumplimiento}%</strong></div>
              </div>
            ))}
          </div>

          {/* Tabs internos */}
          <Card>
            <div style={{ display: "flex", gap: 4, borderBottom: "2px solid #f1f5f9", marginBottom: 16, marginTop: -8 }}>
              {[{ id: "clausulas", label: "Matriz de Cláusulas" }, { id: "salarios", label: "Benchmarking Salarial" }, { id: "desvios", label: "Análisis de Desvíos" }].map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)}
                  style={{ padding: "10px 14px", border: "none", background: "transparent", fontWeight: activeTab === t.id ? 700 : 500, fontSize: 13, color: activeTab === t.id ? "#1d4ed8" : "#64748b", borderBottom: activeTab === t.id ? "2px solid #1d4ed8" : "2px solid transparent", cursor: "pointer", marginBottom: -2 }}>
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === "clausulas" && (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr>
                      <th style={{ padding: "10px 14px", textAlign: "left", color: "#64748b", fontWeight: 700, borderBottom: "2px solid #f1f5f9", fontSize: 12 }}>Cláusula</th>
                      <th style={{ padding: "10px 14px", textAlign: "left", color: "#1d4ed8", fontWeight: 700, borderBottom: "2px solid #f1f5f9", fontSize: 12 }}>{convA.nombre.split("–")[0]}</th>
                      <th style={{ padding: "10px 14px", textAlign: "left", color: "#059669", fontWeight: 700, borderBottom: "2px solid #f1f5f9", fontSize: 12 }}>{convB.nombre.split("–")[0]}</th>
                      <th style={{ padding: "10px 14px", textAlign: "left", color: "#64748b", fontWeight: 700, borderBottom: "2px solid #f1f5f9", fontSize: 12 }}>Diferencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allTipos.map((tipo, i) => {
                      const clA = convA.clausulas.find(c => c.tipo === tipo);
                      const clB = convB.clausulas.find(c => c.tipo === tipo) || { detalle: "—" };
                      const diff = clA?.valor && clB?.valor ? ((clB.valor - clA.valor) / clA.valor * 100).toFixed(1) : null;
                      return (
                        <tr key={i} style={{ borderBottom: "1px solid #f8fafc" }}>
                          <td style={{ padding: "10px 14px", fontWeight: 700, color: "#374151", fontSize: 12 }}>{tipo}</td>
                          <td style={{ padding: "10px 14px", color: "#1e40af" }}>{clA?.detalle}</td>
                          <td style={{ padding: "10px 14px", color: "#166534" }}>{clB.detalle}</td>
                          <td style={{ padding: "10px 14px" }}>
                            {diff !== null && (
                              <span style={{ fontSize: 12, fontWeight: 700, color: parseFloat(diff) >= 0 ? "#15803d" : "#991b1b" }}>
                                {parseFloat(diff) >= 0 ? "▲" : "▼"} {Math.abs(diff)}%
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "salarios" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[convA, convB].map((c, idx) => {
                  const salBase = c.clausulas.find(cl => cl.tipo === "Salario Básico");
                  return (
                    <div key={c.id} style={{ background: idx === 0 ? "#eff6ff" : "#f0fdf4", borderRadius: 12, padding: 16, border: `1px solid ${idx === 0 ? "#bfdbfe" : "#86efac"}` }}>
                      <div style={{ fontWeight: 800, fontSize: 13, color: idx === 0 ? "#1d4ed8" : "#059669", marginBottom: 10 }}>{c.nombre}</div>
                      <div style={{ fontSize: 12, color: "#374151", marginBottom: 8 }}>{salBase?.detalle}</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {[{ label: "Antigüedad (1 año)", pct: 1 }, { label: "Antigüedad (5 años)", pct: 5 }, { label: "Antigüedad (10 años)", pct: 10 }].map(({ label, pct }) => {
                          const antVal = c.clausulas.find(cl => cl.tipo === "Antigüedad")?.valor || 0;
                          const base = salBase?.valor || 0;
                          const total = base * (1 + (antVal * pct) / 100);
                          return (
                            <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", background: "#fff", borderRadius: 7, fontSize: 12 }}>
                              <span style={{ color: "#64748b" }}>{label}</span>
                              <span style={{ fontWeight: 700, color: idx === 0 ? "#1d4ed8" : "#059669" }}>${total.toLocaleString("es-AR")}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === "desvios" && (
              <div>
                <p style={{ fontSize: 13, color: "#64748b", marginBottom: 14 }}>Identificación de brechas entre encuadre formal y condiciones efectivas para prevenir reclamos.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    { nivel: "Alto", icon: "🔴", desc: `${convA.nombre.split("–")[1]?.trim()} – Zona desfavorable no contemplada en encuadre actual` },
                    { nivel: "Medio", icon: "🟡", desc: `${convB.nombre.split("–")[1]?.trim()} – Diferencia en jornada laboral puede generar reclamo por horas extra` },
                    { nivel: "Bajo", icon: "🟢", desc: "Vacaciones: ambos convenios cubren mínimo legal. Sin desvío detectado." },
                    { nivel: "Medio", icon: "🟡", desc: "Antigüedad: discrepancia del 0.5% entre convenios puede afectar liquidaciones comparadas." },
                  ].map((d, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, padding: "11px 14px", borderRadius: 10, background: d.nivel === "Alto" ? "#fee2e2" : d.nivel === "Medio" ? "#fef9c3" : "#dcfce7", border: `1px solid ${d.nivel === "Alto" ? "#fca5a5" : d.nivel === "Medio" ? "#fde047" : "#86efac"}`, fontSize: 13 }}>
                      <span style={{ fontSize: 16 }}>{d.icon}</span>
                      <div>
                        <span style={{ fontWeight: 700, color: "#0f172a" }}>Riesgo {d.nivel}: </span>
                        <span style={{ color: "#374151" }}>{d.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <AiButton onClick={handleAnalizar} loading={loading} label="✦ Análisis comparativo completo con IA" color="#7c3aed" />
          </div>
          {loading && <Spinner />}
          <AiResult text={analisis} title="📊 Análisis Comparativo IA" />
        </>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 3 – SIMULADOR DE NEGOCIACIÓN
═══════════════════════════════════════════════════════════════ */
function SimuladorNegociacion() {
  const [convenio, setConvenio] = useState(CONVENIOS[0]);
  const [aumento, setAumento] = useState(20);
  const [inflacion, setInflacion] = useState(150);
  const [empleados, setEmpleados] = useState(100);
  const [propuesta, setPropuesta] = useState("");
  const [registro, setRegistro] = useState([]);
  const [aiEval, setAiEval] = useState("");
  const [loading, setLoading] = useState(false);

  const salBase = convenio.clausulas.find(c => c.tipo === "Salario Básico")?.valor || 400000;
  const salNuevo = salBase * (1 + aumento / 100);
  const costoMensual = salNuevo * empleados;
  const costoAnual = costoMensual * 13;
  const aumentoReal = aumento - inflacion < 0 ? aumento - inflacion : aumento - inflacion;

  async function handleEvaluar() {
    if (!propuesta.trim()) return;
    setLoading(true); setAiEval("");
    const resp = await callClaude(
      "Sos experto en negociación colectiva y BATNA en Argentina. Evaluás propuestas de forma estratégica y objetiva.",
      `Convenio: ${convenio.nombre}\nSalario base actual: $${salBase.toLocaleString()}\nAumento propuesto: ${aumento}%\nInflación estimada: ${inflacion}%\nEmpleados afectados: ${empleados}\nCosto mensual proyectado: $${costoMensual.toLocaleString()}\nCosto anual proyectado: $${costoAnual.toLocaleString()}\nAumento real (ajustado): ${aumentoReal.toFixed(1)}%\n\nPropuesta de la parte: "${propuesta}"\n\nEvaluá esta propuesta desde la perspectiva de la empresa y del sindicato. Identificá el BATNA para cada parte. Sugerí estrategias de contraoferta y señalá riesgos.`,
      1200
    );
    const nueva = { id: registro.length + 1, texto: propuesta, fecha: new Date().toLocaleDateString("es-AR"), estado: "Evaluada" };
    setRegistro(prev => [nueva, ...prev]);
    setAiEval(resp); setLoading(false); setPropuesta("");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Selector + sliders */}
      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 16 }}>
        <Card>
          <SectionTitle sub="Base del escenario">⚙️ Configuración</SectionTitle>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>CONVENIO BASE</label>
            <select value={convenio.id} onChange={e => setConvenio(CONVENIOS.find(c => c.id === parseInt(e.target.value)))}
              style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, background: "#fff" }}>
              {CONVENIOS.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          {[
            { label: `Aumento propuesto: ${aumento}%`, val: aumento, set: setAumento, min: 0, max: 150, color: "#1d4ed8" },
            { label: `Inflación estimada: ${inflacion}%`, val: inflacion, set: setInflacion, min: 50, max: 300, color: "#dc2626" },
            { label: `Empleados afectados: ${empleados}`, val: empleados, set: setEmpleados, min: 1, max: 1000, color: "#059669" },
          ].map(({ label, val, set, min, max, color }) => (
            <div key={label} style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6 }}>{label}</div>
              <input type="range" min={min} max={max} value={val} onChange={e => set(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: color }} />
            </div>
          ))}
        </Card>

        {/* KPIs de simulación */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
            <KpiCard icon="💰" label="Salario actual" value={`$${(salBase / 1000).toFixed(0)}k`} bg="#f8fafc" color="#374151" />
            <KpiCard icon="📈" label="Salario proyectado" value={`$${(salNuevo / 1000).toFixed(0)}k`} bg="#eff6ff" color="#1d4ed8" />
            <KpiCard icon="🏢" label="Costo mensual total" value={`$${(costoMensual / 1000000).toFixed(1)}M`} bg="#fef9c3" color="#854d0e" />
            <KpiCard icon="📅" label="Costo anual total" value={`$${(costoAnual / 1000000).toFixed(1)}M`} bg={aumentoReal < 0 ? "#dcfce7" : "#fee2e2"} color={aumentoReal < 0 ? "#15803d" : "#991b1b"} />
          </div>
          <Card style={{ flex: 1 }}>
            <SectionTitle sub="Impacto real del aumento propuesto">📊 Aumento Real vs Inflación</SectionTitle>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: "#374151", fontWeight: 600 }}>Aumento nominal</span>
                  <span style={{ fontWeight: 700, color: "#1d4ed8" }}>{aumento}%</span>
                </div>
                <div style={{ background: "#f1f5f9", borderRadius: 6, height: 10, marginBottom: 10 }}>
                  <div style={{ height: "100%", borderRadius: 6, background: "#1d4ed8", width: `${Math.min(aumento / 2, 100)}%` }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: "#374151", fontWeight: 600 }}>Inflación estimada</span>
                  <span style={{ fontWeight: 700, color: "#dc2626" }}>{inflacion}%</span>
                </div>
                <div style={{ background: "#f1f5f9", borderRadius: 6, height: 10, marginBottom: 10 }}>
                  <div style={{ height: "100%", borderRadius: 6, background: "#dc2626", width: `${Math.min(inflacion / 3, 100)}%` }} />
                </div>
              </div>
              <div style={{ textAlign: "center", background: aumentoReal < 0 ? "#dcfce7" : "#fee2e2", borderRadius: 12, padding: "16px 20px", border: `1px solid ${aumentoReal < 0 ? "#86efac" : "#fca5a5"}` }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: aumentoReal < 0 ? "#15803d" : "#991b1b" }}>{aumentoReal.toFixed(1)}%</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: aumentoReal < 0 ? "#15803d" : "#991b1b" }}>Aumento real</div>
                <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>{aumentoReal < 0 ? "Pérdida de poder adquisitivo" : "Ganancia real"}</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Registro de propuestas */}
        <Card>
          <SectionTitle sub="Trazabilidad de tratativas paritarias">📝 Registro de Propuestas</SectionTitle>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input value={propuesta} onChange={e => setPropuesta(e.target.value)}
              placeholder="Registrar propuesta de la parte (sindicato o empresa)..."
              style={{ flex: 1, padding: "10px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, outline: "none" }} />
            <AiButton onClick={handleEvaluar} loading={loading} disabled={!propuesta.trim()} label="✦ Evaluar" />
          </div>
          {registro.length === 0 ? (
            <p style={{ color: "#94a3b8", fontSize: 12, textAlign: "center", padding: 16 }}>Sin propuestas registradas</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {registro.map(r => (
                <div key={r.id} style={{ padding: "10px 12px", background: "#f8fafc", borderRadius: 9, border: "1px solid #e2e8f0", fontSize: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, color: "#0f172a" }}>Propuesta #{r.id}</span>
                    <span style={{ color: "#94a3b8" }}>{r.fecha}</span>
                  </div>
                  <p style={{ color: "#374151", margin: "4px 0 0" }}>{r.texto}</p>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* BATNA */}
        <Card>
          <SectionTitle sub="Alternativas estratégicas de negociación">🎯 Evaluación BATNA</SectionTitle>
          {loading && <Spinner />}
          {aiEval ? (
            <div style={{ fontSize: 13, color: "#1e293b", lineHeight: 1.8, whiteSpace: "pre-wrap", maxHeight: 300, overflowY: "auto" }}>{aiEval}</div>
          ) : (
            <div style={{ textAlign: "center", padding: "30px 20px", color: "#94a3b8" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🎯</div>
              <p style={{ fontSize: 13 }}>Ingresá una propuesta y hacé clic en <strong>Evaluar</strong> para obtener el análisis BATNA.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 4 – GENERADOR DE CLÁUSULAS
═══════════════════════════════════════════════════════════════ */
function GeneradorClausulas() {
  const [sector, setSector] = useState("");
  const [tipo, setTipo] = useState("");
  const [contexto, setContexto] = useState("");
  const [resultado, setResultado] = useState("");
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [interpretation, setInterpretation] = useState("");
  const [loadingInterp, setLoadingInterp] = useState(false);

  const tipos = [
    "Salario y remuneración", "Jornada laboral", "Vacaciones y licencias",
    "Salud y seguridad", "Capacitación y formación", "Resolución de conflictos",
    "Teletrabajo / trabajo remoto", "Robótica e IA en el trabajo",
    "Beneficios adicionales", "Encuadramiento de puestos"
  ];

  async function handleGenerar() {
    if (!sector || !tipo) return;
    setLoading(true); setResultado("");
    const resp = await callClaude(
      "Sos experto redactor de CCT en Argentina con dominio de LCT, jurisprudencia laboral y mejores prácticas internacionales. Redactás cláusulas claras, equitativas y legalmente sólidas. Aplicás siempre el filtro de equidad laboral.",
      `Generá una cláusula modelo para un CCT del sector "${sector}" sobre "${tipo}".${contexto ? ` Contexto: ${contexto}.` : ""}\n\n1. Texto formal de la cláusula\n2. Fundamento legal (normas aplicables)\n3. Equilibrio laboral: ¿beneficia a ambas partes? ¿hay riesgos de inequidad?\n4. Innovación/tecnología si aplica al tipo\n5. Variantes PYME vs gran empresa`,
      1300
    );
    setResultado(resp); setLoading(false);
  }

  async function handleInterpretar() {
    if (!query.trim()) return;
    setLoadingInterp(true); setInterpretation("");
    const resp = await callClaude(
      "Sos un abogado laboralista especialista en interpretación de CCT. Respondés consultas sobre normas convencionales con precisión jurídica.",
      `Consulta de interpretación normativa: "${query}"\n\nRespondé indicando: la norma aplicable, la interpretación correcta, criterios jurisprudenciales relevantes, y cómo armonizar intereses entre empleador y trabajador.`
    );
    setInterpretation(resp); setLoadingInterp(false);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Generador */}
        <Card>
          <SectionTitle sub="Basado en mejores prácticas y legislación vigente">✍️ Asistente de Redacción de Cláusulas</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 5 }}>SECTOR / ACTIVIDAD *</label>
              <input value={sector} onChange={e => setSector(e.target.value)}
                placeholder="Ej: Tecnología, Logística, Salud..."
                style={{ width: "100%", padding: "10px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, outline: "none", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 5 }}>TIPO DE CLÁUSULA *</label>
              <select value={tipo} onChange={e => setTipo(e.target.value)}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, background: "#fff" }}>
                <option value="">Seleccionar tipo...</option>
                {tipos.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 5 }}>CONTEXTO ADICIONAL</label>
              <textarea value={contexto} onChange={e => setContexto(e.target.value)} rows={3}
                placeholder="Ej: empresa de 200 empleados, modalidad híbrida, zona AMBA, integración con robots colaborativos..."
                style={{ width: "100%", padding: "10px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, resize: "vertical", outline: "none", boxSizing: "border-box" }} />
            </div>
          </div>
          <AiButton onClick={handleGenerar} loading={loading} disabled={!sector || !tipo} label="✦ Generar cláusula modelo" color="#059669" />
          {loading && <Spinner />}
          {resultado && (
            <div style={{ marginTop: 16, background: "#f0fdf4", borderRadius: 12, padding: 18, border: "1px solid #86efac", fontSize: 13, color: "#1e293b", lineHeight: 1.8, whiteSpace: "pre-wrap", maxHeight: 400, overflowY: "auto" }}>
              <div style={{ fontWeight: 800, color: "#15803d", marginBottom: 10 }}>📄 Cláusula sugerida – {tipo}</div>
              {resultado}
            </div>
          )}
        </Card>

        {/* Módulo innovación + interpretación */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Innovación tecnológica */}
          <Card>
            <SectionTitle sub="Propuestas para integración de robótica y nuevas tecnologías">🤖 Módulo de Innovación</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { icon: "🦾", titulo: "Robótica colaborativa", desc: "Cláusula de adaptación de puestos por incorporación de robots cobot en línea de producción." },
                { icon: "🧠", titulo: "Inteligencia Artificial supervisora", desc: "Regulación del monitoreo por IA y derechos del trabajador frente a decisiones automatizadas." },
                { icon: "💻", titulo: "Teletrabajo y herramientas digitales", desc: "Provisión de equipos, conectividad y derecho a la desconexión digital." },
                { icon: "📊", titulo: "Capacitación tecnológica", desc: "Obligación patronal de capacitar a trabajadores desplazados por automatización." },
              ].map(({ icon, titulo, desc }) => (
                <div key={titulo} style={{ display: "flex", gap: 12, padding: "10px 12px", background: "#faf5ff", borderRadius: 10, border: "1px solid #e9d5ff", cursor: "pointer" }}
                  onClick={() => { setSector("Industria"); setTipo("Robótica e IA en el trabajo"); setContexto(desc); }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: "#6d28d9" }}>{titulo}</div>
                    <div style={{ fontSize: 11, color: "#7c3aed", marginTop: 2 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Interpretación normativa */}
          <Card>
            <SectionTitle sub="Consultas sobre interpretación de normas convencionales">⚖️ Interpretación Proactiva</SectionTitle>
            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && handleInterpretar()}
                placeholder="Ej: ¿Qué dice la LCT sobre el SMVM en CCT?"
                style={{ flex: 1, padding: "10px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, outline: "none" }} />
              <AiButton onClick={handleInterpretar} loading={loadingInterp} disabled={!query.trim()} label="Consultar" color="#7c3aed" />
            </div>
            {loadingInterp && <Spinner />}
            {interpretation && (
              <div style={{ background: "#faf5ff", borderRadius: 10, padding: 14, fontSize: 13, color: "#1e293b", lineHeight: 1.7, whiteSpace: "pre-wrap", border: "1px solid #e9d5ff", maxHeight: 220, overflowY: "auto" }}>
                {interpretation}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PÁGINA 5 – GESTIÓN DE CONFLICTOS
═══════════════════════════════════════════════════════════════ */
function GestionConflictos() {
  const [reclamos, setReclamos] = useState(RECLAMOS);
  const [nuevo, setNuevo] = useState({ tipo: "Individual", descripcion: "", convenio: CONVENIOS[0].nombre, area: "" });
  const [aiRiesgo, setAiRiesgo] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedConvenio, setSelectedConvenio] = useState(CONVENIOS[0]);

  async function handleMapaRiesgo() {
    setLoading(true); setAiRiesgo("");
    const resumen = reclamos.map(r => `- ${r.tipo}: ${r.descripcion} (${r.convenio}, ${r.estado})`).join("\n");
    const resp = await callClaude(
      "Sos abogado laboralista especialista en compliance y prevención de riesgos convencionales.",
      `Analizá estos reclamos registrados y el convenio ${selectedConvenio.nombre}:\n\nReclamos:\n${resumen}\n\nConvenio:\n${selectedConvenio.clausulas.map(c => `${c.tipo}: ${c.detalle}`).join("\n")}\n\nGenerá un mapa de riesgos normativos por sector y región. Clasificá riesgos como Alto/Medio/Bajo. Indicá contingencias potenciales y recomendaciones para reducir litigiosidad.`,
      1200
    );
    setAiRiesgo(resp); setLoading(false);
  }

  function handleAgregar() {
    if (!nuevo.descripcion.trim()) return;
    setReclamos(prev => [...prev, { ...nuevo, id: prev.length + 1, estado: "Pendiente", fecha: new Date().toLocaleDateString("es-AR") }]);
    setNuevo({ tipo: "Individual", descripcion: "", convenio: CONVENIOS[0].nombre, area: "" });
  }

  const estadoReclamo = { "Pendiente": { bg: "#fef9c3", color: "#854d0e" }, "En proceso": { bg: "#eff6ff", color: "#1d4ed8" }, "Resuelto": { bg: "#dcfce7", color: "#15803d" } };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 14 }}>
        <KpiCard icon="📋" label="Total reclamos" value={reclamos.length} bg="#eff6ff" color="#1d4ed8" />
        <KpiCard icon="⏳" label="Pendientes" value={reclamos.filter(r => r.estado === "Pendiente").length} bg="#fef9c3" color="#854d0e" />
        <KpiCard icon="🔄" label="En proceso" value={reclamos.filter(r => r.estado === "En proceso").length} bg="#eff6ff" color="#1d4ed8" />
        <KpiCard icon="✅" label="Resueltos" value={reclamos.filter(r => r.estado === "Resuelto").length} bg="#dcfce7" color="#15803d" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Registro de reclamos */}
        <Card>
          <SectionTitle sub="Seguimiento de reclamos individuales y colectivos">📋 Registro de Reclamos</SectionTitle>

          {/* Nuevo reclamo */}
          <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14, marginBottom: 14, border: "1px solid #e2e8f0" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 10 }}>NUEVO RECLAMO</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
              <select value={nuevo.tipo} onChange={e => setNuevo({ ...nuevo, tipo: e.target.value })}
                style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12, background: "#fff" }}>
                <option>Individual</option><option>Colectivo</option>
              </select>
              <select value={nuevo.convenio} onChange={e => setNuevo({ ...nuevo, convenio: e.target.value })}
                style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12, background: "#fff" }}>
                {CONVENIOS.map(c => <option key={c.id}>{c.nombre}</option>)}
              </select>
            </div>
            <input value={nuevo.descripcion} onChange={e => setNuevo({ ...nuevo, descripcion: e.target.value })}
              placeholder="Descripción del reclamo..."
              style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12, boxSizing: "border-box", marginBottom: 8 }} />
            <div style={{ display: "flex", gap: 8 }}>
              <input value={nuevo.area} onChange={e => setNuevo({ ...nuevo, area: e.target.value })}
                placeholder="Área responsable..."
                style={{ flex: 1, padding: "8px 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <button onClick={handleAgregar}
                style={{ padding: "8px 16px", borderRadius: 8, background: "#1d4ed8", color: "#fff", border: "none", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                + Agregar
              </button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 7, maxHeight: 380, overflowY: "auto" }}>
            {reclamos.map(r => {
              const sc = estadoReclamo[r.estado] || { bg: "#f3f4f6", color: "#374151" };
              return (
                <div key={r.id} style={{ padding: "10px 12px", borderRadius: 10, background: "#fafafa", border: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{r.descripcion}</div>
                      <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>{r.convenio} · {r.area} · {r.fecha}</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 10, background: r.tipo === "Colectivo" ? "#faf5ff" : "#f0f9ff", color: r.tipo === "Colectivo" ? "#7c3aed" : "#1d4ed8" }}>{r.tipo}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 10, background: sc.bg, color: sc.color }}>{r.estado}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Auditoría + Mapa de riesgos */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card>
            <SectionTitle sub="Indicadores de auditoría y compliance">📊 Auditoría de Liquidaciones</SectionTitle>
            {[
              { label: "Errores en liquidaciones", val: "2.3%", target: "< 1%", ok: false },
              { label: "Cumplimiento normativo general", val: "87%", target: "> 95%", ok: false },
              { label: "Reclamos resueltos en término", val: "75%", target: "> 90%", ok: false },
              { label: "Convenios con alertas activas", val: "2 / 4", target: "0", ok: false },
            ].map(({ label, val, target, ok }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #f8fafc" }}>
                <span style={{ fontSize: 13, color: "#374151" }}>{label}</span>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{val}</span>
                  <span style={{ fontSize: 10, color: "#94a3b8" }}>meta: {target}</span>
                  <span style={{ fontSize: 14 }}>{ok ? "✅" : "⚠️"}</span>
                </div>
              </div>
            ))}
          </Card>

          <Card>
            <SectionTitle sub="Contingencias potenciales por sector o región">🗺️ Mapa de Riesgos Normativos</SectionTitle>
            <div style={{ marginBottom: 12 }}>
              <select value={selectedConvenio.id} onChange={e => setSelectedConvenio(CONVENIOS.find(c => c.id === parseInt(e.target.value)))}
                style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontSize: 13, background: "#fff", marginBottom: 10 }}>
                {CONVENIOS.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
              <AiButton onClick={handleMapaRiesgo} loading={loading} label="✦ Generar Mapa de Riesgos con IA" color="#dc2626" />
            </div>
            {loading && <Spinner />}
            {aiRiesgo && (
              <div style={{ background: "#fff7ed", borderRadius: 10, padding: 14, fontSize: 13, color: "#1e293b", lineHeight: 1.7, whiteSpace: "pre-wrap", border: "1px solid #fed7aa", maxHeight: 260, overflowY: "auto" }}>
                {aiRiesgo}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   APP SHELL
═══════════════════════════════════════════════════════════════ */
const PAGES = [
  { id: "panel", label: "Panel de Control", icon: "⊞", short: "Panel" },
  { id: "comparador", label: "Comparador & Benchmarking", icon: "⚖", short: "Comparar" },
  { id: "simulador", label: "Simulador de Negociación", icon: "◈", short: "Simulador" },
  { id: "clausulas", label: "Generador de Cláusulas", icon: "✦", short: "Cláusulas" },
  { id: "conflictos", label: "Conflictos & Compliance", icon: "◉", short: "Conflictos" },
];

export default function App() {
  const [page, setPage] = useState("panel");

  return (
    <div style={{ fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif", background: "#f1f5f9", minHeight: "100vh" }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes spin { to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
        input:focus, select:focus, textarea:focus { border-color: #93c5fd !important; box-shadow: 0 0 0 3px rgba(147,197,253,0.2); }
      `}</style>

      {/* Sidebar */}
      <div style={{
        position: "fixed", left: 0, top: 0, bottom: 0, width: 220,
        background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
        display: "flex", flexDirection: "column", zIndex: 100,
        boxShadow: "4px 0 24px rgba(0,0,0,0.18)"
      }}>
        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚙</div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 900, color: "#f8fafc", letterSpacing: -0.5 }}>SiGeC</div>
              <div style={{ fontSize: 9, color: "#64748b", letterSpacing: 0.5, lineHeight: 1.3 }}>GESTIÓN DE CCT</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
          {PAGES.map((p, i) => {
            const active = page === p.id;
            return (
              <button key={p.id} onClick={() => setPage(p.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 12px", borderRadius: 10, border: "none",
                  background: active ? "rgba(59,130,246,0.2)" : "transparent",
                  cursor: "pointer", textAlign: "left", transition: "all 0.15s",
                  borderLeft: active ? "3px solid #3b82f6" : "3px solid transparent"
                }}>
                <span style={{ fontSize: 16, color: active ? "#60a5fa" : "#64748b", minWidth: 20, textAlign: "center" }}>{p.icon}</span>
                <div>
                  <div style={{ fontSize: 11, fontWeight: active ? 800 : 500, color: active ? "#e2e8f0" : "#94a3b8", lineHeight: 1.2 }}>{p.short}</div>
                  <div style={{ fontSize: 9, color: active ? "#64748b" : "#475569", marginTop: 1 }}>Módulo {i + 1}</div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Footer sidebar */}
        <div style={{ padding: "14px 16px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
            <span style={{ fontSize: 10, color: "#64748b", fontWeight: 600 }}>Sistema activo · v2.0</span>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ marginLeft: 220, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {/* Topbar */}
        <div style={{ background: "#fff", borderBottom: "1px solid #f1f5f9", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>{PAGES.find(p => p.id === page)?.label}</div>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>Sistema de Gestión Integral de Convenios Colectivos · {new Date().toLocaleDateString("es-AR", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {CONVENIOS.filter(c => c.estado === "Vencido").length > 0 && (
              <span style={{ background: "#fee2e2", color: "#991b1b", fontSize: 11, fontWeight: 700, padding: "5px 12px", borderRadius: 20, border: "1px solid #fca5a5" }}>
                ⚠ {CONVENIOS.filter(c => c.estado === "Vencido").length} CCT vencido
              </span>
            )}
            <span style={{ background: "#dcfce7", color: "#15803d", fontSize: 11, fontWeight: 700, padding: "5px 12px", borderRadius: 20, border: "1px solid #86efac" }}>
              ● {CONVENIOS.filter(c => c.estado === "Vigente").length} vigentes
            </span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "24px 28px", flex: 1 }}>
          {page === "panel" && <PanelControl />}
          {page === "comparador" && <ComparadorConvenios />}
          {page === "simulador" && <SimuladorNegociacion />}
          {page === "clausulas" && <GeneradorClausulas />}
          {page === "conflictos" && <GestionConflictos />}
        </div>
      </div>
    </div>
  );
}
