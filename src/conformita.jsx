import { useState } from "react";

const G = "#D4AF37";
const BG = "#08090c";

// ─── PREGUNTAS ────────────────────────────────────────────
const preguntas = [
  {
    id: 1,
    texto: "¿Cuál es el giro principal de tu empresa?",
    opciones: [
      { valor: "servicios", label: "Servicios profesionales / Consultoría" },
      { valor: "comercio", label: "Comercio / Retail" },
      { valor: "construccion", label: "Construcción / Obra" },
      { valor: "inmobiliaria", label: "Inmobiliaria / Arrendamiento" },
      { valor: "restaurante", label: "Restaurante / Alimentos y bebidas" },
      { valor: "tecnologia", label: "Tecnología / Software" },
      { valor: "manufactura", label: "Manufactura / Industria" },
      { valor: "otro", label: "Otro giro" },
    ],
  },
  {
    id: 2,
    texto: "¿Cuántos empleados tiene tu empresa?",
    opciones: [
      { valor: "1", label: "Solo yo (1 persona)" },
      { valor: "2-15", label: "2 a 15 empleados" },
      { valor: "16-50", label: "16 a 50 empleados" },
      { valor: "50+", label: "Más de 50 empleados" },
    ],
  },
  {
    id: 3,
    texto: "¿En qué ciudad o estado opera principalmente?",
    opciones: [
      { valor: "cdmx", label: "Ciudad de México" },
      { valor: "toluca", label: "Toluca / Estado de México" },
      { valor: "ambas", label: "CDMX y Estado de México" },
      { valor: "otro_estado", label: "Otro estado" },
    ],
  },
  {
    id: 4,
    texto: "¿Tu empresa recaba, usa o almacena datos personales de clientes?",
    opciones: [
      { valor: "si", label: "Sí, tenemos base de datos de clientes" },
      { valor: "basico", label: "Solo lo básico — nombre y contacto" },
      { valor: "no", label: "No manejamos datos personales" },
    ],
  },
  {
    id: 5,
    texto: "¿Tu empresa ocupa un espacio físico arrendado o propio?",
    opciones: [
      { valor: "arrendado", label: "Sí, arrendamos oficina / local" },
      { valor: "propio", label: "Sí, inmueble propio" },
      { valor: "home", label: "Trabajamos desde casa / remoto" },
      { valor: "no", label: "No tenemos espacio fijo" },
    ],
  },
  {
    id: 6,
    texto: "¿Tu empresa tiene o genera algún impacto ambiental?",
    opciones: [
      { valor: "alto", label: "Sí, generamos residuos, emisiones o usamos recursos naturales" },
      { valor: "bajo", label: "Impacto mínimo — oficina o servicios digitales" },
      { valor: "no", label: "No generamos impacto ambiental" },
    ],
  },
  {
    id: 7,
    texto: "¿Tu empresa contrata o ha contratado con el gobierno (federal, estatal o municipal)?",
    opciones: [
      { valor: "si", label: "Sí, somos proveedores del sector público" },
      { valor: "futuro", label: "No aún, pero queremos serlo" },
      { valor: "no", label: "No, solo sector privado" },
    ],
  },
  {
    id: 8,
    texto: "¿Tu empresa realiza operaciones que podrían considerarse vulnerables ante la Ley Antilavado?",
    opciones: [
      { valor: "si", label: "Sí — inmobiliaria, construcción, servicios profesionales o financieros" },
      { valor: "no_seguro", label: "No estoy seguro" },
      { valor: "no", label: "No aplica a nuestro giro" },
    ],
  },
  {
    id: 9,
    texto: "¿Tu empresa tiene contratos de arrendamiento, franquicia, asociación o algún acuerdo especial?",
    opciones: [
      { valor: "arrendamiento", label: "Arrendamiento de inmueble" },
      { valor: "franquicia", label: "Franquicia" },
      { valor: "asociacion", label: "Asociación o joint venture" },
      { valor: "multiple", label: "Varios de los anteriores" },
      { valor: "no", label: "No tenemos contratos especiales" },
    ],
  },
  {
    id: 10,
    texto: "¿Cuál es tu objetivo principal con el compliance?",
    opciones: [
      { valor: "arrancar", label: "Quiero arrancar mi empresa correctamente" },
      { valor: "ordenar", label: "Quiero ordenar una empresa que ya opera" },
      { valor: "crecer", label: "Quiero crecer o escalar sin riesgos legales" },
      { valor: "gobierno", label: "Quiero poder contratar con gobierno" },
      { valor: "vender", label: "Quiero vender o atraer inversión" },
    ],
  },
];

// ─── MOTOR DE DIAGNÓSTICO ─────────────────────────────────
function calcularDiagnostico(respuestas) {
  const r = respuestas;
  let modulo = "Amministrativo";
  let normas = [];
  let alertas = [];
  let score = 0;

  // Base — siempre
  normas.push({ rama: "Fiscal", ley: "CFF + LISR + IVA + CFDI", nivel: "CRÍTICO" });
  normas.push({ rama: "Laboral", ley: "LFT + IMSS + INFONAVIT", nivel: "CRÍTICO" });
  if (r[4] === "si" || r[4] === "basico") normas.push({ rama: "Datos Personales", ley: "LFPDPPP — Aviso de privacidad obligatorio", nivel: "CRÍTICO" });

  // Espacio físico
  if (r[5] === "arrendado") {
    normas.push({ rama: "Arrendamiento", ley: "CFDI arrendamiento — Retención ISR e IVA", nivel: "CRÍTICO" });
    normas.push({ rama: "Protección Civil", ley: "Programa Interno de Protección Civil", nivel: "ALTO" });
    score += 1;
  }
  if (r[5] === "propio" || r[5] === "arrendado") {
    normas.push({ rama: "Uso de Suelo", ley: "Certificado de Uso de Suelo — Municipio / Alcaldía", nivel: "CRÍTICO" });
    score += 1;
  }

  // Giro específico
  if (r[1] === "construccion") {
    modulo = "Specifico";
    normas.push({ rama: "Obra", ley: "NOM-031-STPS — Seguridad en construcción", nivel: "CRÍTICO" });
    normas.push({ rama: "Obra", ley: "Licencia de Construcción — Municipio", nivel: "CRÍTICO" });
    normas.push({ rama: "Obra", ley: "Reglamento de Construcción local", nivel: "CRÍTICO" });
    normas.push({ rama: "Certezza", ley: "→ Conectar con Certezza by LICICON para control de obra", nivel: "RECOMENDADO" });
    alertas.push("Tu giro requiere cumplimiento en seguridad laboral en obra — alta exposición a riesgos.");
    score += 3;
  }
  if (r[1] === "inmobiliaria") {
    modulo = "Specifico";
    normas.push({ rama: "Inmobiliario", ley: "Antilavado — Actividades vulnerables inmobiliarias", nivel: "CRÍTICO" });
    normas.push({ rama: "Inmobiliario", ley: "Código Civil — Contratos de compraventa y arrendamiento", nivel: "CRÍTICO" });
    normas.push({ rama: "Inmobiliario", ley: "Ley del Notariado — Escrituración", nivel: "ALTO" });
    normas.push({ rama: "Catturare", ley: "→ Conectar con Catturare by LICICON para gestión de activos", nivel: "RECOMENDADO" });
    alertas.push("Las operaciones inmobiliarias son actividad vulnerable — requieres registro ante la UIF.");
    score += 3;
  }
  if (r[1] === "restaurante") {
    modulo = "Specifico";
    normas.push({ rama: "Salud", ley: "NOM-251-SSA1 — Prácticas de higiene en alimentos", nivel: "CRÍTICO" });
    normas.push({ rama: "Salud", ley: "Licencia sanitaria — COFEPRIS / Municipio", nivel: "CRÍTICO" });
    normas.push({ rama: "Alcohol", ley: "Licencia de funcionamiento y venta de alcohol", nivel: "ALTO" });
    normas.push({ rama: "Ambiental", ley: "Manejo de residuos orgánicos — LGEEPA", nivel: "ALTO" });
    alertas.push("Requieres licencia sanitaria activa antes de operar. Sin ella, riesgo de clausura.");
    score += 3;
  }
  if (r[1] === "tecnologia") {
    modulo = "Specifico";
    normas.push({ rama: "Tecnología", ley: "Ley Federal de Telecomunicaciones — si aplica", nivel: "ALTO" });
    normas.push({ rama: "Datos", ley: "LFPDPPP + Medidas de seguridad técnicas", nivel: "CRÍTICO" });
    normas.push({ rama: "Firma", ley: "Ley de Firma Electrónica Avanzada — si usas contratos digitales", nivel: "ALTO" });
    score += 2;
  }

  // Gobierno
  if (r[7] === "si" || r[7] === "futuro") {
    modulo = "Specifico";
    normas.push({ rama: "Gobierno", ley: "Ley de Adquisiciones — Registro en CompraNet", nivel: "CRÍTICO" });
    normas.push({ rama: "Anticorrupción", ley: "Ley General del Sistema Nacional Anticorrupción", nivel: "CRÍTICO" });
    normas.push({ rama: "Responsabilidades", ley: "Ley Federal de Responsabilidades Administrativas", nivel: "CRÍTICO" });
    alertas.push("Contratar con gobierno requiere estar al corriente en SAT, IMSS e INFONAVIT.");
    score += 3;
  }

  // Antilavado
  if (r[8] === "si" || r[8] === "no_seguro") {
    normas.push({ rama: "Antilavado", ley: "LFPIORPI — Identificación de actividades vulnerables", nivel: "CRÍTICO" });
    alertas.push("Posible actividad vulnerable — requiere análisis de obligaciones ante la UIF.");
    score += 2;
  }

  // Misura
  if (r[9] !== "no") {
    modulo = "Misura";
    if (r[9] === "arrendamiento") normas.push({ rama: "Misura", ley: "Contrato de arrendamiento — Cumplimiento fiscal y civil", nivel: "ALTO" });
    if (r[9] === "franquicia") normas.push({ rama: "Misura", ley: "Contrato de franquicia — Propiedad industrial, IMPI", nivel: "ALTO" });
    if (r[9] === "asociacion") normas.push({ rama: "Misura", ley: "Convenio de asociación — Ley General de Sociedades Mercantiles", nivel: "ALTO" });
    score += 2;
  }

  // Ambiental
  if (r[6] === "alto") {
    normas.push({ rama: "Ambiental", ley: "LGEEPA + MIA si aplica — SEMARNAT / PROFEPA", nivel: "CRÍTICO" });
    alertas.push("Impacto ambiental alto — verifica si requieres Manifestación de Impacto Ambiental.");
    score += 2;
  }

  // Local
  if (r[3] === "cdmx" || r[3] === "ambas") normas.push({ rama: "Local CDMX", ley: "Constitución CDMX + Código Fiscal CDMX + Reglamentos locales", nivel: "ALTO" });
  if (r[3] === "toluca" || r[3] === "ambas") normas.push({ rama: "Local Edomex", ley: "Código Administrativo Estado de México + Reglamentos Toluca", nivel: "ALTO" });

  // Empleados
  if (r[2] === "16-50" || r[2] === "50+") normas.push({ rama: "STPS", ley: "NOM-035 — Factores de riesgo psicosocial (obligatoria +16 empleados)", nivel: "CRÍTICO" });

  const riesgo = score >= 8 ? "ALTO" : score >= 4 ? "MEDIO" : "BAJO";

  return { modulo, normas, alertas, riesgo, score };
}

// ─── COMPONENTES ──────────────────────────────────────────
const nivelColors = {
  "CRÍTICO": { bg: "rgba(239,68,68,0.12)", text: "#f87171", border: "rgba(239,68,68,0.35)" },
  "ALTO": { bg: "rgba(212,175,55,0.12)", text: "#D4AF37", border: "rgba(212,175,55,0.35)" },
  "MEDIO": { bg: "rgba(99,179,237,0.12)", text: "#63b3ed", border: "rgba(99,179,237,0.35)" },
  "RECOMENDADO": { bg: "rgba(74,222,128,0.10)", text: "#4ade80", border: "rgba(74,222,128,0.3)" },
};

const moduloInfo = {
  Amministrativo: { color: "#63b3ed", desc: "Cumplimiento base para cualquier empresa en México." },
  Specifico: { color: G, desc: "Cumplimiento base más normativa específica de tu giro." },
  Misura: { color: "#4ade80", desc: "Solución a la medida — base, giro y situaciones particulares." },
};

export default function Conformita() {
  const [paso, setPaso] = useState(0); // 0=intro, 1-10=preguntas, 11=resultado
  const [respuestas, setRespuestas] = useState({});
  const [selected, setSelected] = useState(null);
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [enviado, setEnviado] = useState(false);

  const progreso = paso === 0 ? 0 : paso === 11 ? 100 : Math.round((paso / 10) * 100);
  const preguntaActual = preguntas[paso - 1];
  const diagnostico = paso === 11 ? calcularDiagnostico(respuestas) : null;

  const siguiente = () => {
    if (paso === 0) { setPaso(1); return; }
    if (!selected) return;
    setRespuestas(p => ({ ...p, [paso]: selected }));
    setSelected(null);
    if (paso === 10) setPaso(11);
    else setPaso(p => p + 1);
  };

  const anterior = () => {
    if (paso <= 1) { setPaso(0); setSelected(null); return; }
    setSelected(respuestas[paso - 1] || null);
    setPaso(p => p - 1);
  };

  const reiniciar = () => { setPaso(0); setRespuestas({}); setSelected(null); setNombre(""); setEmpresa(""); setEmail(""); setTelefono(""); setEnviado(false); };

  return (
    <div style={{ minHeight: "100vh", background: BG, color: "#e8e4da", fontFamily: "'Cormorant Garamond', Georgia, serif", width: "100%", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600&display=swap');
        html, body, #root { background: #08090c !important; min-height: 100vh; margin: 0; padding: 0; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #D4AF37; border-radius: 2px; }
        .opt { transition: all .25s; cursor: pointer; }
        .opt:hover { background: rgba(212,175,55,0.08) !important; border-color: rgba(212,175,55,0.4) !important; }
        .opt.sel { background: rgba(212,175,55,0.15) !important; border-color: #D4AF37 !important; }
        .btn { transition: all .25s; cursor: pointer; }
        .btn:hover { opacity: .85; transform: translateY(-1px); }
        .fade { animation: fi .4s ease forwards; }
        @keyframes fi { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        input { background: rgba(255,255,255,0.05) !important; border: 1px solid rgba(212,175,55,0.2) !important; color: #e8e4da !important; outline: none !important; font-family: 'Cormorant Garamond', serif !important; }
        input:focus { border-color: rgba(212,175,55,0.5) !important; }
        input::placeholder { color: rgba(232,228,218,0.3) !important; }
      `}</style>

      {/* Header */}
      <header style={{ background: "rgba(8,9,12,0.97)", borderBottom: "1px solid rgba(212,175,55,0.15)", padding: "0 32px", height: 58, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: 4, fontFamily: "'Montserrat',sans-serif" }}>CONFORMITÀ</div>
          <div style={{ fontSize: 7, letterSpacing: 3, color: G, fontFamily: "'Montserrat',sans-serif" }}>BY LICICON · DIAGNÓSTICO NORMATIVO</div>
        </div>
        {paso > 0 && paso < 11 && (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 160, height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
              <div style={{ height: "100%", width: `${progreso}%`, background: G, borderRadius: 2, transition: "width .5s ease" }} />
            </div>
            <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 9, letterSpacing: 2, color: G }}>{paso}/10</span>
          </div>
        )}
      </header>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "48px 48px 80px", width: "100%" }}>

        {/* INTRO */}
        {paso === 0 && (
          <div className="fade">
            <div style={{ fontSize: 9, letterSpacing: 3, color: G, fontFamily: "'Montserrat',sans-serif", marginBottom: 16 }}>DIAGNÓSTICO NORMATIVO GRATUITO</div>
            <h1 style={{ fontSize: "clamp(36px, 6vw, 60px)", fontWeight: 600, lineHeight: 1.1, marginBottom: 16 }}>
              ¿Qué leyes aplican<br />a tu empresa?
            </h1>
            <p style={{ fontSize: "clamp(15px, 2vw, 20px)", color: "rgba(232,228,218,0.6)", lineHeight: 1.8, marginBottom: 40, maxWidth: 520 }}>
              En 10 preguntas te decimos exactamente qué obligaciones normativas tiene tu empresa en México — y qué módulo de Conformità necesitas.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 48 }}>
              {[
                { nombre: "Amministrativo", desc: "Base universal", color: "#63b3ed" },
                { nombre: "Specifico", desc: "Por giro", color: G },
                { nombre: "Misura", desc: "A la medida", color: "#4ade80" },
              ].map(m => (
                <div key={m.nombre} style={{ border: `1px solid rgba(255,255,255,0.07)`, padding: "16px", textAlign: "center" }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: m.color, fontFamily: "'Montserrat',sans-serif", marginBottom: 4, letterSpacing: 1 }}>{m.nombre}</div>
                  <div style={{ fontSize: "clamp(11px, 1.5vw, 13px)", color: "rgba(232,228,218,0.4)", fontFamily: "'Montserrat',sans-serif" }}>{m.desc}</div>
                </div>
              ))}
            </div>
            <button onClick={siguiente} className="btn" style={{ background: G, color: BG, border: "none", padding: "16px 48px", fontSize: 11, letterSpacing: 3, fontFamily: "'Montserrat',sans-serif", fontWeight: 600 }}>
              INICIAR DIAGNÓSTICO →
            </button>
            <div style={{ marginTop: 24, fontSize: 11, color: "rgba(232,228,218,0.3)", fontFamily: "'Montserrat',sans-serif" }}>
              Gratis · 3 minutos · Sin registro previo
            </div>
          </div>
        )}

        {/* PREGUNTAS */}
        {paso >= 1 && paso <= 10 && preguntaActual && (
          <div className="fade" key={paso}>
            <div style={{ fontSize: 9, letterSpacing: 3, color: "rgba(212,175,55,0.5)", fontFamily: "'Montserrat',sans-serif", marginBottom: 20 }}>
              PREGUNTA {paso} DE 10
            </div>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 600, lineHeight: 1.2, marginBottom: 32, maxWidth: 580 }}>
              {preguntaActual.texto}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 40 }}>
              {preguntaActual.opciones.map(op => (
                <div
                  key={op.valor}
                  className={`opt ${selected === op.valor ? "sel" : ""}`}
                  onClick={() => setSelected(op.valor)}
                  style={{
                    border: `1px solid ${selected === op.valor ? G : "rgba(255,255,255,0.08)"}`,
                    padding: "14px 20px",
                    display: "flex", alignItems: "center", gap: 14,
                    background: selected === op.valor ? "rgba(212,175,55,0.15)" : "transparent",
                    position: "relative",
                  }}
                >
                  <div style={{
                    width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                    border: `2px solid ${selected === op.valor ? G : "rgba(255,255,255,0.2)"}`,
                    background: selected === op.valor ? G : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {selected === op.valor && <div style={{ width: 6, height: 6, borderRadius: "50%", background: BG }} />}
                  </div>
                  <span style={{ fontSize: "clamp(14px, 2vw, 18px)", color: selected === op.valor ? "#e8e4da" : "rgba(232,228,218,0.7)" }}>
                    {op.label}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={anterior} className="btn" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(232,228,218,0.5)", padding: "12px 24px", fontSize: 10, letterSpacing: 2, fontFamily: "'Montserrat',sans-serif" }}>
                ← ATRÁS
              </button>
              <button onClick={siguiente} disabled={!selected} className="btn" style={{ background: selected ? G : "rgba(212,175,55,0.2)", color: selected ? BG : "rgba(212,175,55,0.3)", border: "none", padding: "12px 36px", fontSize: 10, letterSpacing: 3, fontFamily: "'Montserrat',sans-serif", fontWeight: 600, cursor: selected ? "pointer" : "not-allowed" }}>
                {paso === 10 ? "VER DIAGNÓSTICO →" : "SIGUIENTE →"}
              </button>
            </div>
          </div>
        )}

        {/* RESULTADO */}
        {paso === 11 && diagnostico && (
          <div className="fade">
            <div style={{ fontSize: 9, letterSpacing: 3, color: G, fontFamily: "'Montserrat',sans-serif", marginBottom: 16 }}>DIAGNÓSTICO COMPLETADO</div>

            {/* Módulo recomendado */}
            <div style={{ border: `1px solid ${moduloInfo[diagnostico.modulo].color}`, padding: "28px", marginBottom: 24, background: `${moduloInfo[diagnostico.modulo].color}10` }}>
              <div style={{ fontSize: 9, letterSpacing: 3, fontFamily: "'Montserrat',sans-serif", color: moduloInfo[diagnostico.modulo].color, marginBottom: 8 }}>MÓDULO RECOMENDADO</div>
              <div style={{ fontSize: 42, fontWeight: 700, color: moduloInfo[diagnostico.modulo].color, marginBottom: 8, fontFamily: "'Montserrat',sans-serif", letterSpacing: 2 }}>
                {diagnostico.modulo}
              </div>
              <div style={{ fontSize: 15, color: "rgba(232,228,218,0.7)" }}>{moduloInfo[diagnostico.modulo].desc}</div>
            </div>

            {/* Riesgo y normas */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16, marginBottom: 24 }}>
              <div style={{ border: "1px solid rgba(255,255,255,0.07)", padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: 9, letterSpacing: 2, color: "rgba(232,228,218,0.4)", fontFamily: "'Montserrat',sans-serif", marginBottom: 8 }}>NIVEL DE RIESGO</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: diagnostico.riesgo === "ALTO" ? "#f87171" : diagnostico.riesgo === "MEDIO" ? G : "#4ade80" }}>
                  {diagnostico.riesgo}
                </div>
              </div>
              <div style={{ border: "1px solid rgba(255,255,255,0.07)", padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: 9, letterSpacing: 2, color: "rgba(232,228,218,0.4)", fontFamily: "'Montserrat',sans-serif", marginBottom: 8 }}>OBLIGACIONES IDENTIFICADAS</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: G }}>{diagnostico.normas.length}</div>
                <div style={{ fontSize: 11, color: "rgba(232,228,218,0.4)", fontFamily: "'Montserrat',sans-serif" }}>normas y leyes aplicables</div>
              </div>
            </div>

            {/* Alertas */}
            {diagnostico.alertas.length > 0 && (
              <div style={{ border: "1px solid rgba(239,68,68,0.3)", background: "rgba(239,68,68,0.06)", padding: "16px 20px", marginBottom: 24 }}>
                <div style={{ fontSize: 9, letterSpacing: 2, color: "#f87171", fontFamily: "'Montserrat',sans-serif", marginBottom: 10 }}>⚠ ALERTAS CRÍTICAS</div>
                {diagnostico.alertas.map((a, i) => (
                  <div key={i} style={{ fontSize: "clamp(13px, 1.8vw, 15px)", color: "rgba(232,228,218,0.8)", marginBottom: 6, paddingLeft: 12, borderLeft: "2px solid rgba(239,68,68,0.4)" }}>
                    {a}
                  </div>
                ))}
              </div>
            )}

            {/* Normas */}
            <div style={{ border: "1px solid rgba(255,255,255,0.07)", marginBottom: 32 }}>
              <div style={{ background: "rgba(212,175,55,0.06)", padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ fontSize: 9, letterSpacing: 3, color: G, fontFamily: "'Montserrat',sans-serif" }}>OBLIGACIONES NORMATIVAS APLICABLES</span>
              </div>
              {diagnostico.normas.map((n, i) => {
                const nc = nivelColors[n.nivel] || nivelColors["MEDIO"];
                return (
                  <div key={i} style={{ padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                    <div>
                      <div style={{ fontSize: 9, letterSpacing: 2, color: "rgba(212,175,55,0.5)", fontFamily: "'Montserrat',sans-serif", marginBottom: 3 }}>{n.rama.toUpperCase()}</div>
                      <div style={{ fontSize: "clamp(13px, 1.8vw, 15px)", color: n.nivel === "RECOMENDADO" ? "#4ade80" : "#e8e4da" }}>{n.ley}</div>
                    </div>
                    <span style={{ flexShrink: 0, fontSize: 8, letterSpacing: 1, padding: "3px 10px", background: nc.bg, color: nc.text, border: `1px solid ${nc.border}`, fontFamily: "'Montserrat',sans-serif" }}>
                      {n.nivel}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Captura de lead */}
            {!enviado ? (
              <div style={{ border: "1px solid rgba(212,175,55,0.2)", padding: "28px", background: "rgba(212,175,55,0.03)", marginBottom: 24 }}>
                <div style={{ fontSize: 9, letterSpacing: 3, color: G, fontFamily: "'Montserrat',sans-serif", marginBottom: 8 }}>SOLICITAR PLAN DE CUMPLIMIENTO COMPLETO</div>
                <p style={{ fontSize: "clamp(14px, 2vw, 17px)", color: "rgba(232,228,218,0.6)", marginBottom: 20, lineHeight: 1.7 }}>
                  Este es tu diagnóstico inicial. El plan completo incluye calendario de cumplimiento, documentación requerida y acompañamiento institucional.
                </p>
                <form
                  action="https://formspree.io/f/mlgadkge"
                  method="POST"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!nombre || !email) return;
                    const fd = new FormData(e.target);
                    try {
                      const res = await fetch("https://formspree.io/f/mlgadkge", {
                        method: "POST", body: fd, headers: { "Accept": "application/json" }
                      });
                      if (res.ok) setEnviado(true);
                    } catch(err) { setEnviado(true); }
                  }}
                >
                  {/* Hidden diagnosis fields */}
                  <input type="hidden" name="modulo_recomendado" value={diagnostico?.modulo || ""} />
                  <input type="hidden" name="nivel_riesgo" value={diagnostico?.riesgo || ""} />
                  <input type="hidden" name="obligaciones_detectadas" value={diagnostico?.normas?.length || 0} />
                  <input type="hidden" name="alertas" value={diagnostico?.alertas?.join(" | ") || "Ninguna"} />
                  <input type="hidden" name="_subject" value={`Nuevo diagnóstico Conformità — ${nombre || "Lead"}`} />

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 8, letterSpacing: 2, color: "rgba(212,175,55,0.6)", fontFamily: "'Montserrat',sans-serif", marginBottom: 5 }}>NOMBRE</div>
                      <input name="nombre" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Tu nombre" required style={{ width: "100%", padding: "10px 12px", fontSize: 14 }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 8, letterSpacing: 2, color: "rgba(212,175,55,0.6)", fontFamily: "'Montserrat',sans-serif", marginBottom: 5 }}>EMPRESA</div>
                      <input name="empresa" value={empresa} onChange={e => setEmpresa(e.target.value)} placeholder="Nombre de tu empresa" style={{ width: "100%", padding: "10px 12px", fontSize: 14 }} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                    <div>
                      <div style={{ fontSize: 8, letterSpacing: 2, color: "rgba(212,175,55,0.6)", fontFamily: "'Montserrat',sans-serif", marginBottom: 5 }}>CORREO</div>
                      <input name="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@empresa.com" required style={{ width: "100%", padding: "10px 12px", fontSize: 14 }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 8, letterSpacing: 2, color: "rgba(212,175,55,0.6)", fontFamily: "'Montserrat',sans-serif", marginBottom: 5 }}>TELÉFONO / WHATSAPP</div>
                      <input name="telefono" value={telefono} onChange={e => setTelefono(e.target.value)} placeholder="+52 55 0000 0000" style={{ width: "100%", padding: "10px 12px", fontSize: 14 }} />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn"
                    style={{ background: G, color: BG, border: "none", padding: "14px 32px", fontSize: 10, letterSpacing: 3, fontFamily: "'Montserrat',sans-serif", fontWeight: 600, width: "100%", cursor: "pointer" }}
                  >
                    SOLICITAR PLAN COMPLETO →
                  </button>
                </form>
              </div>
            ) : (
              <div style={{ border: "1px solid rgba(74,222,128,0.3)", padding: "28px", background: "rgba(74,222,128,0.05)", marginBottom: 24, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>✓</div>
                <div style={{ fontSize: 20, fontWeight: 600, color: "#4ade80", marginBottom: 8 }}>Solicitud recibida</div>
                <div style={{ fontSize: 14, color: "rgba(232,228,218,0.6)" }}>
                  Un especialista de LICICON se pondrá en contacto contigo en menos de 24 horas.
                </div>
              </div>
            )}

            {/* Sello institucional */}
            <div style={{ border: "1px solid rgba(212,175,55,0.12)", padding: "16px 20px", textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 11, color: "rgba(232,228,218,0.4)", fontFamily: "'Montserrat',sans-serif", fontStyle: "italic", lineHeight: 1.8 }}>
                "Diagnóstico emitido bajo criterio jurídico institucional por<br />
                <strong style={{ color: G }}>LICICON Smart Asset Management & Compliance</strong>"
              </div>
            </div>

            <button onClick={reiniciar} className="btn" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(232,228,218,0.5)", padding: "10px 24px", fontSize: 9, letterSpacing: 2, fontFamily: "'Montserrat',sans-serif" }}>
              ← NUEVO DIAGNÓSTICO
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(212,175,55,0.1)", padding: "20px 32px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 8, letterSpacing: 2, color: "rgba(232,228,218,0.2)" }}>CONFORMITÀ BY LICICON · DIAGNÓSTICO NORMATIVO INSTITUCIONAL</span>
        <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 8, letterSpacing: 2, color: "rgba(232,228,218,0.2)" }}>ISO 27001 · ISO 31000 · ISO 37301</span>
      </footer>
    </div>
  );
}