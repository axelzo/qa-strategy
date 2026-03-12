import { useState, useEffect, useRef } from "react";
import { useIsMobile } from "../hooks/useIsMobile";

const COLORS = {
  navy: "#0A1628",
  deepBlue: "#122240",
  blue: "#1A3C6E",
  accent: "#00D4AA",
  accentDark: "#00B894",
  gold: "#F0B429",
  orange: "#FF6B35",
  white: "#FFFFFF",
  light: "#E8EDF4",
  lightBlue: "#C5D5EA",
  muted: "#8899AA",
  cardBg: "#0F1D35",
  cardBorder: "#1E3354",
};

const AnimatedNumber = ({ end, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const GlowDot = ({ color, size = 8 }) => (
  <span style={{
    display: "inline-block", width: size, height: size, borderRadius: "50%",
    background: color, boxShadow: `0 0 ${size}px ${color}80`,
  }} />
);

const PhaseCard = ({ number, title, subtitle, items, color, icon }) => (
  <div style={{
    background: `linear-gradient(135deg, ${COLORS.cardBg}, ${COLORS.deepBlue})`,
    border: `1px solid ${COLORS.cardBorder}`,
    borderRadius: 16, padding: "28px 24px", position: "relative", overflow: "hidden",
    transition: "transform 0.3s, box-shadow 0.3s",
  }}
  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${color}25`; }}
  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
  >
    <div style={{
      position: "absolute", top: -20, right: -20, width: 100, height: 100,
      borderRadius: "50%", background: `${color}08`, border: `1px solid ${color}15`,
    }} />
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
        background: `${color}18`, border: `1px solid ${color}40`, fontSize: 20,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: color, letterSpacing: 2, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>
          Fase {number}
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.white, fontFamily: "'Outfit', sans-serif", lineHeight: 1.2 }}>
          {title}
        </div>
      </div>
    </div>
    <div style={{ fontSize: 13, color: COLORS.lightBlue, lineHeight: 1.5, marginBottom: 14, fontFamily: "'Outfit', sans-serif" }}>
      {subtitle}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
          <GlowDot color={color} size={7} />
          <span style={{ fontSize: 12.5, color: COLORS.light, lineHeight: 1.5, fontFamily: "'Outfit', sans-serif" }}>{item}</span>
        </div>
      ))}
    </div>
  </div>
);

export default function InfographicES() {
  const isMobile = useIsMobile();
  return (
    <div style={{
      background: `linear-gradient(160deg, ${COLORS.navy} 0%, #0D1F3C 40%, #0A1628 100%)`,
      minHeight: "100vh", color: COLORS.white, fontFamily: "'Outfit', sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* BG Grid */}
      <div style={{
        position: "fixed", inset: 0, opacity: 0.03,
        backgroundImage: `linear-gradient(${COLORS.accent} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.accent} 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      {/* Floating orbs */}
      <div style={{ position: "fixed", top: "10%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.accent}06, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "15%", left: "3%", width: 350, height: 350, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.gold}05, transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: isMobile ? "24px 16px" : "48px 32px", position: "relative", zIndex: 1 }}>

        {/* ── HEADER ── */}
        <header style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 20px",
            border: `1px solid ${COLORS.accent}40`, borderRadius: 40, marginBottom: 20,
            background: `${COLORS.accent}08`,
          }}>
            <GlowDot color={COLORS.accent} size={8} />
            <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.accent, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>
              QA Strategy &middot; AI-Powered Workflow
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 900, lineHeight: 1.08,
            margin: "0 0 16px", letterSpacing: -1.5,
            background: `linear-gradient(135deg, ${COLORS.white}, ${COLORS.accent})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            Elevando la Calidad<br />con IA + Testing Inteligente
          </h1>

          <p style={{
            fontSize: 18, color: COLORS.muted, maxWidth: 650, margin: "0 auto 28px",
            lineHeight: 1.6, fontWeight: 400,
          }}>
            Un flujo de trabajo que potencia al equipo de QA combinando la experiencia humana
            con la automatización inteligente para entregar software de mayor calidad, más rápido.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            {[
              { label: "Jira", desc: "Gestión de Proyecto" },
              { label: "Xray", desc: "Test Management" },
              { label: "AccelQ", desc: "AI Automation" },
            ].map((t, i) => (
              <div key={i} style={{
                padding: "10px 22px", borderRadius: 12,
                background: `${COLORS.cardBg}`, border: `1px solid ${COLORS.cardBorder}`,
                display: "flex", alignItems: "center", gap: 10,
              }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: [COLORS.accent, COLORS.gold, COLORS.orange][i] }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.white }}>{t.label}</div>
                  <div style={{ fontSize: 11, color: COLORS.muted }}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* ── KPI BANNER ── */}
        <section style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16,
          marginBottom: 56,
        }}>
          {[
            { value: 60, suffix: "%", label: "Reducción en tiempo de creación de test cases", color: COLORS.accent },
            { value: 3, suffix: "x", label: "Mayor cobertura de pruebas con automatización", color: COLORS.gold },
            { value: 40, suffix: "%", label: "Reducción en tiempo de ciclo de entregas", color: COLORS.orange },
            { value: 95, suffix: "%", label: "Cobertura de requerimientos objetivo", color: COLORS.accent },
          ].map((kpi, i) => (
            <div key={i} style={{
              textAlign: "center", padding: "28px 16px", borderRadius: 16,
              background: `linear-gradient(160deg, ${COLORS.cardBg}, ${COLORS.deepBlue})`,
              border: `1px solid ${COLORS.cardBorder}`,
              position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", bottom: -2, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, transparent, ${kpi.color}, transparent)`,
              }} />
              <div style={{
                fontSize: 42, fontWeight: 900, color: kpi.color, lineHeight: 1,
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                <AnimatedNumber end={kpi.value} suffix={kpi.suffix} />
              </div>
              <div style={{ fontSize: 12, color: COLORS.lightBlue, marginTop: 8, lineHeight: 1.4 }}>
                {kpi.label}
              </div>
            </div>
          ))}
        </section>

        {/* ── CORE MESSAGE ── */}
        <section style={{
          display: "flex", flexWrap: "wrap", gap: 20, marginBottom: 56,
        }}>
          <div style={{
            flex: "1 1 280px",
            padding: "32px 28px", borderRadius: 16,
            background: `linear-gradient(135deg, ${COLORS.accent}12, ${COLORS.accent}05)`,
            border: `1px solid ${COLORS.accent}25`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 28 }}>🧑‍💻</span>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: COLORS.accent, margin: 0 }}>Testing Manual</h3>
            </div>
            <p style={{ fontSize: 14, color: COLORS.lightBlue, lineHeight: 1.7, margin: "0 0 16px" }}>
              La voz del usuario final dentro del proceso de QA. Los testers manuales aportan juicio humano, conocimiento del negocio y creatividad que ninguna máquina puede replicar.
            </p>
            {["Validación de experiencia de usuario real", "Testing exploratorio y creativo", "Evaluación de UI/UX y usabilidad", "Interpretación de lógica de negocio"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ color: COLORS.accent, fontSize: 14, fontWeight: 700 }}>✓</span>
                <span style={{ fontSize: 12.5, color: COLORS.light }}>{t}</span>
              </div>
            ))}
          </div>

          <div style={{
            flex: "1 1 280px",
            padding: "32px 28px", borderRadius: 16,
            background: `linear-gradient(135deg, ${COLORS.gold}12, ${COLORS.gold}05)`,
            border: `1px solid ${COLORS.gold}25`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 28 }}>⚡</span>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: COLORS.gold, margin: 0 }}>Automatización con IA</h3>
            </div>
            <p style={{ fontSize: 14, color: COLORS.lightBlue, lineHeight: 1.7, margin: "0 0 16px" }}>
              Amplifica las capacidades del equipo ejecutando miles de pruebas de forma consistente, generando escenarios automáticamente y liberando tiempo para pruebas de alto valor.
            </p>
            {["Generación automática de escenarios (AutoPilot)", "Ejecución 24/7 sin fatiga", "Self-healing para menor mantenimiento", "Cobertura de regresión masiva"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ color: COLORS.gold, fontSize: 14, fontWeight: 700 }}>✓</span>
                <span style={{ fontSize: 12.5, color: COLORS.light }}>{t}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── SECTION: IMPLEMENTATION PHASES ── */}
        <section style={{ marginBottom: 56 }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.accent, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" }}>
              Roadmap de Implementación
            </div>
            <h2 style={{ fontSize: 32, fontWeight: 800, margin: 0, letterSpacing: -0.5 }}>
              5 Fases hacia la Excelencia en QA
            </h2>
          </div>

          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20,
          }}>
            <PhaseCard number={1} title="Fundación Jira + Xray" icon="🏗️" color={COLORS.accent}
              subtitle="Establecer la base estructurada de gestión de pruebas."
              items={[
                "Configurar Test Cases, Test Sets, Test Executions en Xray",
                "Estructura de repositorio organizada por módulo",
                "Matriz de trazabilidad requerimiento → test case",
                "Convenciones de nomenclatura estandarizadas",
              ]}
            />
            <PhaseCard number={2} title="Testing Manual + IA" icon="🧠" color={COLORS.gold}
              subtitle="Potenciar la calidad de los test cases con asistencia de IA."
              items={[
                "Análisis masivo de casos existentes con IA",
                "Identificación de brechas y escenarios faltantes",
                "Optimización de pasos y datos de prueba",
                "Revisión y validación humana obligatoria",
              ]}
            />
            <PhaseCard number={3} title="AccelQ + AutoPilot" icon="🤖" color={COLORS.orange}
              subtitle="Conectar Jira con AccelQ para generación automática de escenarios."
              items={[
                "Integración nativa Jira ↔ AccelQ bidireccional",
                "AutoPilot genera scripts de automatización con IA",
                "Self-healing locators para reducir mantenimiento",
                "Framework de calidad por niveles (A-D)",
              ]}
            />
            <PhaseCard number={4} title="Ejecución Híbrida" icon="🔄" color="#8B5CF6"
              subtitle="Combinar manual + automatizado en un gate de calidad unificado."
              items={[
                "Clasificación: qué automatizar vs. testing manual",
                "Cadencia de ejecución por evento (build, sprint, release)",
                "20-30% de tiempo dedicado a testing exploratorio",
                "Dashboard unificado de cobertura en Jira",
              ]}
            />
            <PhaseCard number={5} title="Optimización Continua" icon="📈" color="#EC4899"
              subtitle="Mejora continua basada en datos y evolución del equipo."
              items={[
                "8 KPIs con metas concretas y cadencia de revisión",
                "Ciclo: Analizar → Identificar → Optimizar → Escalar",
                "Evolución de roles: de ejecución a estrategia",
                "Mitigación proactiva de riesgos",
              ]}
            />
          </div>
        </section>

        {/* ── WORKFLOW FLOW ── */}
        <section style={{
          marginBottom: 56, padding: "36px 32px", borderRadius: 20,
          background: `linear-gradient(135deg, ${COLORS.cardBg}, ${COLORS.deepBlue})`,
          border: `1px solid ${COLORS.cardBorder}`,
        }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.gold, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6, fontFamily: "'JetBrains Mono', monospace" }}>
              Flujo de Trabajo
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>
              Del Test Case al Reporte Unificado
            </h2>
          </div>

          <div style={{
            display: "flex", alignItems: isMobile ? "flex-start" : "center",
            justifyContent: isMobile ? "flex-start" : "center",
            flexWrap: isMobile ? "nowrap" : "wrap",
            gap: 8,
            overflowX: isMobile ? "auto" : "visible",
            paddingBottom: isMobile ? 8 : 0,
            WebkitOverflowScrolling: "touch",
          }}>
            {[
              { step: "1", label: "Crear Test Cases\nen Xray", color: COLORS.accent },
              null,
              { step: "2", label: "IA refina\ny optimiza", color: COLORS.gold },
              null,
              { step: "3", label: "Ejecución\nManual (UX)", color: COLORS.accent },
              null,
              { step: "4", label: "Sync a\nAccelQ", color: COLORS.orange },
              null,
              { step: "5", label: "AutoPilot\ngenera scripts", color: COLORS.gold },
              null,
              { step: "6", label: "Ejecución\nAutomatizada", color: COLORS.orange },
              null,
              { step: "7", label: "Resultados\nen Jira", color: COLORS.accent },
            ].map((item, i) => {
              if (!item) return (
                <span key={i} style={{ color: COLORS.muted, fontSize: 18, fontWeight: 300 }}>→</span>
              );
              return (
                <div key={i} style={{
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 100,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center",
                    justifyContent: "center", background: `${item.color}20`, border: `2px solid ${item.color}`,
                    fontSize: 16, fontWeight: 800, color: item.color, fontFamily: "'JetBrains Mono', monospace",
                  }}>{item.step}</div>
                  <span style={{ fontSize: 11, color: COLORS.light, textAlign: "center", lineHeight: 1.4, whiteSpace: "pre-line" }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── TEAM EVOLUTION ── */}
        <section style={{ marginBottom: 56 }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.orange, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6, fontFamily: "'JetBrains Mono', monospace" }}>
              Evolución del Equipo
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>
              De Ejecución a Liderazgo Estratégico
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 20 }}>
            {[
              {
                role: "Tester Manual",
                icon: "🔍",
                before: "Ejecutar test cases paso a paso",
                after: "Testing exploratorio, liderazgo UAT, revisión de outputs IA, estrategia de calidad",
                color: COLORS.accent,
              },
              {
                role: "Tester de Automatización",
                icon: "⚙️",
                before: "Escritura y mantenimiento de scripts",
                after: "Optimización de AutoPilot, gestión CI/CD, estrategia de cobertura",
                color: COLORS.gold,
              },
              {
                role: "QA Lead",
                icon: "🎯",
                before: "Coordinación de ejecución",
                after: "Análisis de métricas, estrategia basada en riesgo, reportes a stakeholders",
                color: COLORS.orange,
              },
            ].map((item, i) => (
              <div key={i} style={{
                padding: "24px 20px", borderRadius: 16,
                background: `linear-gradient(160deg, ${COLORS.cardBg}, ${COLORS.deepBlue})`,
                border: `1px solid ${COLORS.cardBorder}`,
              }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: item.color, marginBottom: 16 }}>{item.role}</div>
                <div style={{
                  padding: "10px 14px", borderRadius: 8, marginBottom: 10,
                  background: `${COLORS.navy}80`, border: `1px solid #ffffff10`,
                }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: COLORS.muted, letterSpacing: 1, marginBottom: 4, textTransform: "uppercase" }}>Antes</div>
                  <div style={{ fontSize: 12.5, color: COLORS.lightBlue, lineHeight: 1.4 }}>{item.before}</div>
                </div>
                <div style={{
                  padding: "10px 14px", borderRadius: 8,
                  background: `${item.color}10`, border: `1px solid ${item.color}30`,
                }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: item.color, letterSpacing: 1, marginBottom: 4, textTransform: "uppercase" }}>Después</div>
                  <div style={{ fontSize: 12.5, color: COLORS.light, lineHeight: 1.4 }}>{item.after}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── BOTTOM CTA ── */}
        <section style={{
          textAlign: "center", padding: "40px 32px", borderRadius: 20,
          background: `linear-gradient(135deg, ${COLORS.accent}12, ${COLORS.gold}08)`,
          border: `1px solid ${COLORS.accent}20`,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.accent}10, transparent 70%)`,
          }} />
          <h2 style={{
            fontSize: 28, fontWeight: 800, margin: "0 0 12px", lineHeight: 1.2,
            background: `linear-gradient(135deg, ${COLORS.white}, ${COLORS.accent})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            No reemplazamos testers — los empoderamos
          </h2>
          <p style={{
            fontSize: 16, color: COLORS.lightBlue, maxWidth: 600, margin: "0 auto 24px",
            lineHeight: 1.6,
          }}>
            La combinación de experiencia humana + inteligencia artificial
            permite entregar <strong style={{ color: COLORS.accent }}>mejor software</strong>,
            <strong style={{ color: COLORS.gold }}> más rápido</strong> y con
            <strong style={{ color: COLORS.orange }}> menos defectos</strong>.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
            {[
              { icon: "🛡️", text: "Mayor Calidad" },
              { icon: "🚀", text: "Entregas Más Rápidas" },
              { icon: "📊", text: "Mejor Cobertura" },
              { icon: "💡", text: "Equipo Empoderado" },
            ].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 22 }}>{b.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.white }}>{b.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          marginTop: 40, textAlign: "center", paddingTop: 24,
          borderTop: `1px solid ${COLORS.cardBorder}`,
        }}>
          <div style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 1 }}>
            Jira &middot; Xray &middot; AccelQ &middot; AI-Powered QA Strategy
          </div>
        </footer>
      </div>
    </div>
  );
}
