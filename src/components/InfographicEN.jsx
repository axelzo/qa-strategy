import { useState, useEffect, useRef } from "react";
import { useIsMobile } from "../hooks/useIsMobile";

const C = {
  orange: "#FF6C0E",
  orangeLight: "#FF8A3D",
  orangeDark: "#E05A00",
  charcoal: "#4A4F54",
  charcoalDeep: "#3A3F44",
  charcoalDark: "#2E3236",
  warmGray: "#BFB7B0",
  warmGrayLight: "#D4CEC8",
  warmGrayPale: "#EAE6E2",
  cream: "#F7F5F2",
  white: "#FFFFFF",
  offWhite: "#FAFAF8",
  dark: "#1E2124",
};

const AnimNum = ({ end, suffix = "", duration = 1800 }) => {
  const [n, setN] = useState(0);
  const [go, setGo] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setGo(true); }, { threshold: 0.2 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (!go) return;
    let v = 0;
    const s = end / (duration / 16);
    const t = setInterval(() => { v += s; if (v >= end) { setN(end); clearInterval(t); } else setN(Math.floor(v)); }, 16);
    return () => clearInterval(t);
  }, [go, end, duration]);
  return <span ref={ref}>{n}{suffix}</span>;
};

const PhaseCard = ({ number, title, subtitle, items, accent, icon }) => {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: C.white,
        borderRadius: 14, padding: "26px 22px", position: "relative", overflow: "hidden",
        border: `1px solid ${hov ? accent : C.warmGrayLight}`,
        boxShadow: hov ? `0 8px 32px ${accent}18` : `0 2px 12px #00000008`,
        transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
        transform: hov ? "translateY(-3px)" : "none",
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 3,
        background: `linear-gradient(90deg, ${accent}, ${accent}60)`,
        opacity: hov ? 1 : 0.5, transition: "opacity 0.3s",
      }} />
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
          background: `${accent}12`, fontSize: 20, flexShrink: 0,
        }}>{icon}</div>
        <div>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: accent, letterSpacing: 2.5, textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>
            Phase {number}
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: C.charcoalDark, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.25 }}>
            {title}
          </div>
        </div>
      </div>
      <p style={{ fontSize: 13, color: C.charcoal, lineHeight: 1.55, margin: "0 0 14px", fontFamily: "'DM Sans', sans-serif" }}>
        {subtitle}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {items.map((t, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
            <span style={{
              marginTop: 5, width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
              background: accent, boxShadow: `0 0 6px ${accent}50`,
            }} />
            <span style={{ fontSize: 12.5, color: C.charcoal, lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif" }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function InfographicEN() {
  const isMobile = useIsMobile();
  return (
    <div style={{
      background: C.offWhite, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* Subtle BG pattern */}
      <div style={{
        position: "fixed", inset: 0, opacity: 0.025, pointerEvents: "none",
        backgroundImage: `radial-gradient(${C.warmGray} 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }} />

      {/* Decorative top bar */}
      <div style={{ height: 4, background: `linear-gradient(90deg, ${C.orange}, ${C.orangeLight}, ${C.orange})` }} />

      <div style={{ maxWidth: 1080, margin: "0 auto", padding: isMobile ? "24px 16px" : "44px 28px", position: "relative", zIndex: 1 }}>

        {/* ── HEADER ── */}
        <header style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px",
            border: `1.5px solid ${C.orange}35`, borderRadius: 30, marginBottom: 18,
            background: `${C.orange}08`,
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.orange, boxShadow: `0 0 8px ${C.orange}60` }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: C.orange, letterSpacing: 2.5, textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>
              QA Strategy &middot; AI-Powered Workflow
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 900, lineHeight: 1.08,
            margin: "0 0 14px", letterSpacing: -1.2, color: C.charcoalDark,
          }}>
            Elevating Quality Through<br />
            <span style={{ color: C.orange }}>AI + Intelligent Testing</span>
          </h1>

          <p style={{
            fontSize: 17, color: C.charcoal, maxWidth: 620, margin: "0 auto 26px",
            lineHeight: 1.65, fontWeight: 400,
          }}>
            A workflow that empowers the QA team by combining human expertise
            with intelligent automation to deliver higher quality software, faster.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            {[
              { label: "Jira", desc: "Project Management", col: C.orange },
              { label: "Xray", desc: "Test Management", col: C.charcoal },
              { label: "AccelQ", desc: "AI Automation", col: C.orange },
            ].map((t, i) => (
              <div key={i} style={{
                padding: "9px 20px", borderRadius: 10, background: C.white,
                border: `1px solid ${C.warmGrayLight}`, display: "flex", alignItems: "center", gap: 10,
                boxShadow: "0 1px 4px #00000006",
              }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.col }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.charcoalDark }}>{t.label}</div>
                  <div style={{ fontSize: 10.5, color: C.warmGray, fontWeight: 500 }}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* ── KPI STRIP ── */}
        <section style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14,
          marginBottom: 52,
        }}>
          {[
            { value: 60, suffix: "%", label: "Reduction in test case creation time", color: C.orange },
            { value: 3, suffix: "x", label: "Greater test coverage with automation", color: C.charcoal },
            { value: 40, suffix: "%", label: "Reduction in release cycle time", color: C.orange },
            { value: 95, suffix: "%", label: "Requirement coverage target", color: C.charcoal },
          ].map((k, i) => (
            <div key={i} style={{
              textAlign: "center", padding: "26px 14px", borderRadius: 14,
              background: C.white, border: `1px solid ${C.warmGrayLight}`,
              position: "relative", overflow: "hidden", boxShadow: "0 1px 6px #00000006",
            }}>
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 3,
                background: k.color,
              }} />
              <div style={{
                fontSize: 40, fontWeight: 900, color: k.color, lineHeight: 1,
                fontFamily: "'DM Mono', monospace",
              }}>
                <AnimNum end={k.value} suffix={k.suffix} />
              </div>
              <div style={{ fontSize: 12, color: C.charcoal, marginTop: 8, lineHeight: 1.4, fontWeight: 500 }}>
                {k.label}
              </div>
            </div>
          ))}
        </section>

        {/* ── MANUAL vs. AUTOMATION ── */}
        <section style={{ display: "flex", flexWrap: "wrap", gap: 18, marginBottom: 52 }}>
          <div style={{
            flex: "1 1 280px",
            padding: "30px 26px", borderRadius: 16, background: C.white,
            border: `1px solid ${C.warmGrayLight}`, boxShadow: "0 2px 12px #00000006",
            borderLeft: `4px solid ${C.orange}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 14 }}>
              <span style={{ fontSize: 26 }}>🧑‍💻</span>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: C.charcoalDark, margin: 0 }}>Manual Testing</h3>
            </div>
            <p style={{ fontSize: 13.5, color: C.charcoal, lineHeight: 1.65, margin: "0 0 16px" }}>
              The voice of the end user inside the QA process. Manual testers bring human judgment, business knowledge, and creativity that no machine can replicate.
            </p>
            {["Real end-user experience validation", "Exploratory and creative testing", "UI/UX and usability assessment", "Business logic interpretation"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
                <span style={{ color: C.orange, fontSize: 15, fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: 12.5, color: C.charcoal }}>{t}</span>
              </div>
            ))}
          </div>

          <div style={{
            flex: "1 1 280px",
            padding: "30px 26px", borderRadius: 16, background: C.white,
            border: `1px solid ${C.warmGrayLight}`, boxShadow: "0 2px 12px #00000006",
            borderLeft: `4px solid ${C.charcoal}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 14 }}>
              <span style={{ fontSize: 26 }}>⚡</span>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: C.charcoalDark, margin: 0 }}>AI-Powered Automation</h3>
            </div>
            <p style={{ fontSize: 13.5, color: C.charcoal, lineHeight: 1.65, margin: "0 0 16px" }}>
              Amplifies team capabilities by executing thousands of tests consistently, generating scenarios automatically, and freeing time for high-value testing.
            </p>
            {["Automatic scenario generation (AutoPilot)", "24/7 execution without fatigue", "Self-healing for less maintenance", "Massive regression coverage"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
                <span style={{ color: C.charcoal, fontSize: 15, fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: 12.5, color: C.charcoal }}>{t}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── PHASES ── */}
        <section style={{ marginBottom: 52 }}>
          <div style={{ textAlign: "center", marginBottom: 30 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.orange, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>
              Implementation Roadmap
            </div>
            <h2 style={{ fontSize: 30, fontWeight: 800, margin: 0, color: C.charcoalDark, letterSpacing: -0.5 }}>
              5 Phases to QA Excellence
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
            <PhaseCard number={1} title="Jira + Xray Foundation" icon="🏗️" accent={C.orange}
              subtitle="Establish a structured test management foundation with standardized processes."
              items={[
                "Configure Test Cases, Test Sets, Test Executions in Xray",
                "Repository structure organized by module",
                "Requirement → Test Case traceability matrix",
                "Standardized naming conventions",
              ]}
            />
            <PhaseCard number={2} title="AI-Enhanced Manual Testing" icon="🧠" accent={C.charcoal}
              subtitle="Elevate test case quality through AI-assisted refinement and gap analysis."
              items={[
                "Bulk analysis of existing cases with AI",
                "Identification of gaps and missing scenarios",
                "Step and test data optimization",
                "Mandatory human review and validation",
              ]}
            />
            <PhaseCard number={3} title="AccelQ + AutoPilot" icon="🤖" accent={C.orange}
              subtitle="Connect Jira with AccelQ for automatic automation scenario generation."
              items={[
                "Native bidirectional Jira ↔ AccelQ integration",
                "AutoPilot generates automation scripts with AI",
                "Self-healing locators to reduce maintenance",
                "Quality framework by level (A-D)",
              ]}
            />
            <PhaseCard number={4} title="Hybrid Execution" icon="🔄" accent={C.charcoal}
              subtitle="Combine manual + automated into a unified quality gate."
              items={[
                "Classification: what to automate vs. manual testing",
                "Execution cadence by event (build, sprint, release)",
                "20-30% time dedicated to exploratory testing",
                "Unified coverage dashboard in Jira",
              ]}
            />
            <PhaseCard number={5} title="Continuous Optimization" icon="📈" accent={C.orange}
              subtitle="Data-driven continuous improvement and team evolution."
              items={[
                "8 KPIs with concrete targets and review cadence",
                "Cycle: Analyze → Identify → Optimize → Scale",
                "Role evolution: from execution to strategy",
                "Proactive risk mitigation",
              ]}
            />
          </div>
        </section>

        {/* ── WORKFLOW STRIP ── */}
        <section style={{
          marginBottom: 52, padding: "32px 28px", borderRadius: 18,
          background: C.white, border: `1px solid ${C.warmGrayLight}`,
          boxShadow: "0 2px 16px #00000006",
        }}>
          <div style={{ textAlign: "center", marginBottom: 26 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.orange, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4, fontFamily: "'DM Mono', monospace" }}>
              Workflow
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0, color: C.charcoalDark }}>
              From Test Case to Unified Reporting
            </h2>
          </div>

          <div style={{
            display: "flex", alignItems: isMobile ? "flex-start" : "center",
            justifyContent: isMobile ? "flex-start" : "center",
            flexWrap: isMobile ? "nowrap" : "wrap",
            gap: 6,
            overflowX: isMobile ? "auto" : "visible",
            paddingBottom: isMobile ? 8 : 0,
            WebkitOverflowScrolling: "touch",
          }}>
            {[
              { s: "1", l: "Create Test Cases\nin Xray", c: C.orange },
              null,
              { s: "2", l: "AI refines\n& optimizes", c: C.charcoal },
              null,
              { s: "3", l: "Manual Execution\n(UX validation)", c: C.orange },
              null,
              { s: "4", l: "Sync to\nAccelQ", c: C.charcoal },
              null,
              { s: "5", l: "AutoPilot\ngenerates scripts", c: C.orange },
              null,
              { s: "6", l: "Automated\nExecution", c: C.charcoal },
              null,
              { s: "7", l: "Unified Results\nin Jira", c: C.orange },
            ].map((item, i) => {
              if (!item) return (
                <svg key={i} width="28" height="12" viewBox="0 0 28 12" style={{ flexShrink: 0 }}>
                  <path d="M2 6h18m0 0l-4-4m4 4l-4 4" stroke={C.warmGray} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              );
              return (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 90, maxWidth: 100 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: "50%", display: "flex", alignItems: "center",
                    justifyContent: "center", background: `${item.c}12`, border: `2px solid ${item.c}`,
                    fontSize: 15, fontWeight: 800, color: item.c, fontFamily: "'DM Mono', monospace",
                  }}>{item.s}</div>
                  <span style={{ fontSize: 10.5, color: C.charcoal, textAlign: "center", lineHeight: 1.35, whiteSpace: "pre-line", fontWeight: 500 }}>
                    {item.l}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── TEAM EVOLUTION ── */}
        <section style={{ marginBottom: 52 }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.orange, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>
              Team Evolution
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: C.charcoalDark }}>
              From Execution to Strategic Leadership
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 18 }}>
            {[
              {
                role: "Manual Tester", icon: "🔍",
                before: "Execute test cases step-by-step",
                after: "Exploratory testing, UAT leadership, AI output review, quality strategy",
                col: C.orange,
              },
              {
                role: "Automation Tester", icon: "⚙️",
                before: "Script writing and maintenance",
                after: "AutoPilot optimization, CI/CD pipeline management, coverage strategy",
                col: C.charcoal,
              },
              {
                role: "QA Lead", icon: "🎯",
                before: "Execution coordination",
                after: "Metrics analysis, risk-based strategy, stakeholder reporting",
                col: C.orange,
              },
            ].map((r, i) => (
              <div key={i} style={{
                padding: "24px 20px", borderRadius: 14, background: C.white,
                border: `1px solid ${C.warmGrayLight}`, boxShadow: "0 1px 8px #00000006",
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{r.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: r.col, marginBottom: 14 }}>{r.role}</div>
                <div style={{
                  padding: "10px 14px", borderRadius: 8, marginBottom: 10,
                  background: C.cream, border: `1px solid ${C.warmGrayLight}`,
                }}>
                  <div style={{ fontSize: 9.5, fontWeight: 700, color: C.warmGray, letterSpacing: 1.5, marginBottom: 3, textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>Before</div>
                  <div style={{ fontSize: 12.5, color: C.charcoal, lineHeight: 1.45 }}>{r.before}</div>
                </div>
                <div style={{
                  padding: "10px 14px", borderRadius: 8,
                  background: `${r.col}08`, border: `1px solid ${r.col}25`,
                }}>
                  <div style={{ fontSize: 9.5, fontWeight: 700, color: r.col, letterSpacing: 1.5, marginBottom: 3, textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>After</div>
                  <div style={{ fontSize: 12.5, color: C.charcoalDark, lineHeight: 1.45 }}>{r.after}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA BANNER ── */}
        <section style={{
          textAlign: "center", padding: "38px 30px", borderRadius: 18,
          background: `linear-gradient(135deg, ${C.charcoalDark}, ${C.charcoalDeep})`,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: -80, right: -80, width: 260, height: 260, borderRadius: "50%",
            background: `radial-gradient(circle, ${C.orange}12, transparent 70%)`, pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%",
            background: `radial-gradient(circle, ${C.orange}08, transparent 70%)`, pointerEvents: "none",
          }} />

          <h2 style={{
            fontSize: 26, fontWeight: 800, margin: "0 0 10px", lineHeight: 1.2, color: C.white,
          }}>
            We don't replace testers — <span style={{ color: C.orange }}>we empower them</span>
          </h2>
          <p style={{
            fontSize: 15, color: C.warmGray, maxWidth: 580, margin: "0 auto 24px", lineHeight: 1.6,
          }}>
            The combination of human expertise + artificial intelligence
            enables delivering <strong style={{ color: C.orange }}>better software</strong>,{" "}
            <strong style={{ color: C.warmGrayPale }}>faster</strong>, and with{" "}
            <strong style={{ color: C.orange }}>fewer defects</strong>.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 28, flexWrap: "wrap" }}>
            {[
              { icon: "🛡️", text: "Higher Quality" },
              { icon: "🚀", text: "Faster Delivery" },
              { icon: "📊", text: "Better Coverage" },
              { icon: "💡", text: "Empowered Team" },
            ].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 20 }}>{b.icon}</span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: C.white }}>{b.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          marginTop: 36, textAlign: "center", paddingTop: 20,
          borderTop: `1px solid ${C.warmGrayLight}`,
        }}>
          <div style={{ fontSize: 11, color: C.warmGray, letterSpacing: 1.5, fontFamily: "'DM Mono', monospace" }}>
            Jira &middot; Xray &middot; AccelQ &middot; AI-Powered QA Strategy
          </div>
        </footer>
      </div>
    </div>
  );
}
