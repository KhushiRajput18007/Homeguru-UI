"use client";

import { useState } from "react";

const inputStyle: React.CSSProperties = {
  padding: "11px 14px",
  borderRadius: 10,
  border: "1px solid var(--pl-line)",
  fontSize: "0.9375rem",
  fontFamily: "Matter, sans-serif",
  color: "var(--pl-ink)",
  background: "var(--pl-paper)",
  outline: "none",
  width: "100%",
};

export default function StudentSignupClient() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [password, setPassword]   = useState("");
  const [created, setCreated]     = useState(false);
  const [showPass, setShowPass]   = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !phone.trim()) return;
    setCreated(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        fontFamily: "Matter, sans-serif",
        background: "var(--pl-paper)",
      }}
    >
      {/* ── Left: form ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "28px clamp(24px, 5vw, 64px)",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
            <img src="/logo.webp" alt="HomeGuru" style={{ height: 32, width: "auto" }} />
          </a>
          <div style={{ display: "inline-flex", background: "var(--pl-mist)", borderRadius: 999, padding: 4, gap: 4 }}>
            <a
              href="/student-signup"
              style={{ padding: "6px 16px", borderRadius: 999, fontSize: "0.8125rem", fontWeight: 600, background: "var(--pl-ink)", color: "var(--pl-paper)", textDecoration: "none" }}
            >
              Student
            </a>
            <a
              href="/become-a-tutor"
              style={{ padding: "6px 16px", borderRadius: 999, fontSize: "0.8125rem", fontWeight: 500, color: "var(--pl-ink-soft)", textDecoration: "none" }}
            >
              Tutor
            </a>
          </div>
        </div>

        {/* Form body */}
        <div style={{ maxWidth: 440, width: "100%", margin: "32px auto" }}>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(1.6rem, 3.2vw, 2.2rem)",
              color: "var(--pl-ink)",
              margin: "0 0 6px",
              fontWeight: 400,
              letterSpacing: "-0.025em",
              lineHeight: 1.1,
            }}
          >
            Start learning today
          </h1>
          <p style={{ fontSize: "0.9375rem", color: "var(--pl-ink-soft)", margin: "0 0 24px", lineHeight: 1.6 }}>
            Create your student account — it&apos;s free
          </p>

          {created ? (
            <div style={{ background: "var(--pl-honey-soft)", border: "1px solid var(--pl-line)", borderRadius: 16, padding: "24px 20px" }}>
              <p style={{ fontSize: "1.0625rem", fontWeight: 600, color: "var(--pl-ink)", margin: "0 0 8px" }}>
                Welcome to HomeGuru, {firstName}!
              </p>
              <p style={{ fontSize: "0.875rem", color: "var(--pl-ink-soft)", margin: "0 0 16px", lineHeight: 1.6 }}>
                Your student account is ready. Browse 10,000+ verified tutors and book your first free demo session.
              </p>
              <a
                href="/find-tutor"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--pl-ink)", color: "var(--pl-paper)", padding: "11px 22px", borderRadius: 999, fontSize: "0.875rem", fontWeight: 600, textDecoration: "none" }}
              >
                Find your tutor →
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>

              {/* Personal info */}
              <div>
                <p style={{ fontSize: "0.6875rem", fontWeight: 600, color: "var(--pl-ink-faint)", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 10px" }}>
                  Personal info
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>First name</p>
                    <input type="text" required placeholder="Ravi" value={firstName} onChange={(e) => setFirstName(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Last name</p>
                    <input type="text" required placeholder="Sharma" value={lastName} onChange={(e) => setLastName(e.target.value)} style={inputStyle} />
                  </div>
                </div>
              </div>

              <div>
                <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Email address</p>
                <input type="email" required placeholder="ravi@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
              </div>

              <div>
                <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Phone number</p>
                <input type="tel" required placeholder="98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} />
              </div>

              {/* Security */}
              <div>
                <p style={{ fontSize: "0.6875rem", fontWeight: 600, color: "var(--pl-ink-faint)", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 10px" }}>
                  Security
                </p>
                <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Password</p>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="Min. 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ ...inputStyle, paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--pl-ink-faint)", fontSize: 13, fontFamily: "inherit" }}
                  >
                    {showPass ? "hide" : "show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                style={{ background: "var(--pl-ink)", color: "var(--pl-paper)", border: "none", borderRadius: 999, padding: "13px 20px", fontSize: "0.9375rem", fontWeight: 600, cursor: "pointer", fontFamily: "Matter, sans-serif", marginTop: 4, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background 0.2s" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#3a313f")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--pl-ink)")}
              >
                Create Account
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <p style={{ fontSize: "0.75rem", color: "var(--pl-ink-faint)", textAlign: "center", margin: 0 }}>
                By signing up you agree to our{" "}
                <a href="/terms-of-use" style={{ color: "var(--pl-honey-deep)" }}>Terms</a>
                {" "}&amp;{" "}
                <a href="/privacy-policy" style={{ color: "var(--pl-honey-deep)" }}>Privacy Policy</a>
              </p>
            </form>
          )}
        </div>

        <p style={{ fontSize: "0.75rem", color: "var(--pl-ink-faint)", margin: 0 }}>
          ©2026 HomeGuru · Already have an account?{" "}
          <a href="https://app.homeguruworld.com/login?source=homeguruworld" style={{ color: "var(--pl-honey-deep)", fontWeight: 600 }}>Login</a>
        </p>
      </div>

      {/* ── Right: illustration panel ── */}
      <div
        style={{
          background: "var(--pl-mist)",
          borderLeft: "1px solid var(--pl-line)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "clamp(40px, 6vw, 80px) clamp(28px, 5vw, 64px)",
          gap: 28,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* subtle paint wash */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "url(/paint-honey.webp)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.06, pointerEvents: "none" }} />

        {/* ── Storyset-style students illustration (inline SVG, animated) ── */}
        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 440 }}>
          <svg
            viewBox="0 0 500 380"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Four students standing together"
            style={{ display: "block", width: "100%", height: "auto" }}
          >
            {/* ── Background: wall, floor, noticeboard, clock ── */}
            {/* wall */}
            <rect x="0" y="0" width="500" height="310" fill="#f8f5f1" rx="0"/>
            {/* floor line */}
            <rect x="0" y="308" width="500" height="72" fill="#ede9e4" rx="0"/>
            {/* shadow on floor */}
            <ellipse cx="250" cy="316" rx="210" ry="10" fill="#d9c9b8" opacity="0.35"/>

            {/* noticeboard */}
            <rect x="28" y="40" width="98" height="120" rx="5" fill="#e0d6cb" stroke="#c8bdb0" strokeWidth="1.5"/>
            <rect x="34" y="46" width="86" height="108" rx="3" fill="#f4f0eb"/>
            {/* pin */}
            <circle cx="77" cy="52" r="4" fill="#d9911e"/>
            {/* paper lines on board */}
            <rect x="40" y="62" width="60" height="5" rx="2" fill="#c8c0b5" opacity="0.7"/>
            <rect x="40" y="74" width="45" height="5" rx="2" fill="#c8c0b5" opacity="0.5"/>
            <rect x="40" y="86" width="55" height="5" rx="2" fill="#c8c0b5" opacity="0.5"/>
            <rect x="40" y="98" width="40" height="5" rx="2" fill="#c8c0b5" opacity="0.4"/>
            <rect x="40" y="110" width="52" height="5" rx="2" fill="#c8c0b5" opacity="0.4"/>
            <rect x="40" y="122" width="48" height="5" rx="2" fill="#c8c0b5" opacity="0.3"/>
            {/* pencil on board */}
            <rect x="88" y="90" width="5" height="28" rx="2" fill="#d9911e" transform="rotate(15 88 90)"/>

            {/* shelf on right */}
            <rect x="370" y="90" width="110" height="8" rx="3" fill="#d4c9bc" stroke="#c0b5a8" strokeWidth="1"/>
            {/* books on shelf */}
            <rect x="378" y="58" width="14" height="34" rx="2" fill="#8c8591"/>
            <rect x="394" y="62" width="14" height="30" rx="2" fill="#b5a89a"/>
            <rect x="410" y="55" width="14" height="37" rx="2" fill="#d9911e" opacity="0.8"/>
            <rect x="426" y="64" width="14" height="28" rx="2" fill="#5d5562" opacity="0.7"/>
            <rect x="442" y="60" width="14" height="32" rx="2" fill="#c8c0b5"/>
            {/* bracket */}
            <rect x="370" y="90" width="6" height="30" rx="2" fill="#c0b5a8"/>
            <rect x="474" y="90" width="6" height="30" rx="2" fill="#c0b5a8"/>

            {/* clock — animated hands */}
            <circle cx="265" cy="68" r="34" fill="#f0ece7" stroke="#d9cfc5" strokeWidth="2.5"/>
            <circle cx="265" cy="68" r="29" fill="#ffffff" stroke="#ede8e2" strokeWidth="1"/>
            {/* tick marks */}
            {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => {
              const r = deg * Math.PI / 180;
              const x1 = 265 + 23 * Math.sin(r);
              const y1 = 68 - 23 * Math.cos(r);
              const x2 = 265 + (i % 3 === 0 ? 19 : 21) * Math.sin(r);
              const y2 = 68 - (i % 3 === 0 ? 19 : 21) * Math.cos(r);
              return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c8c0b5" strokeWidth={i % 3 === 0 ? 2 : 1}/>;
            })}
            {/* clock center */}
            <circle cx="265" cy="68" r="3" fill="#8c8591"/>
            {/* minute hand — animated */}
            <line x1="265" y1="68" x2="265" y2="46" stroke="#5d5562" strokeWidth="2.5" strokeLinecap="round"
              style={{ transformOrigin: "265px 68px", animation: "clockMinute 60s linear infinite" }}/>
            {/* hour hand */}
            <line x1="265" y1="68" x2="257" y2="52" stroke="#231c26" strokeWidth="3" strokeLinecap="round"
              style={{ transformOrigin: "265px 68px", animation: "clockHour 720s linear infinite" }}/>
            {/* hanging string */}
            <line x1="265" y1="34" x2="265" y2="20" stroke="#c8c0b5" strokeWidth="1.5"/>

            {/* ═══════════════════════════════
                STUDENT 1 — boy, yellow hoodie, backpack, cap (far left)
            ═══════════════════════════════ */}
            <g style={{ animation: "floatA 4s ease-in-out infinite" }}>
              {/* shadow */}
              <ellipse cx="92" cy="318" rx="30" ry="6" fill="#c8bdb0" opacity="0.4"/>
              {/* legs */}
              <rect x="78" y="260" width="14" height="52" rx="6" fill="#3a3550"/>
              <rect x="96" y="260" width="14" height="52" rx="6" fill="#3a3550"/>
              {/* shoes */}
              <ellipse cx="85" cy="313" rx="12" ry="5" fill="#231c26"/>
              <ellipse cx="103" cy="313" rx="12" ry="5" fill="#231c26"/>
              {/* hoodie body */}
              <rect x="68" y="175" width="56" height="90" rx="14" fill="#d9911e"/>
              {/* backpack */}
              <rect x="56" y="182" width="22" height="62" rx="8" fill="#b8740f"/>
              <rect x="60" y="192" width="14" height="10" rx="3" fill="#c8830f"/>
              {/* hood/neck */}
              <rect x="80" y="168" width="28" height="20" rx="8" fill="#d9911e"/>
              {/* head */}
              <ellipse cx="94" cy="145" rx="22" ry="24" fill="#f0c89a"/>
              {/* cap */}
              <ellipse cx="94" cy="126" rx="24" ry="8" fill="#d9911e"/>
              <rect x="70" y="120" width="48" height="14" rx="7" fill="#d9911e"/>
              <rect x="66" y="128" width="12" height="5" rx="2" fill="#b8740f"/>
              {/* face */}
              <circle cx="88" cy="143" r="2.5" fill="#6b4a2a"/>
              <circle cx="100" cy="143" r="2.5" fill="#6b4a2a"/>
              <path d="M88 154 Q94 159 100 154" stroke="#8b5a30" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              {/* arm raised slightly */}
              <rect x="122" y="185" width="12" height="40" rx="6" fill="#d9911e" transform="rotate(15 122 185)"/>
              <ellipse cx="134" cy="223" rx="9" ry="10" fill="#f0c89a"/>
            </g>

            {/* ═══════════════════════════════
                STUDENT 2 — girl, glasses, holding books (second from left)
            ═══════════════════════════════ */}
            <g style={{ animation: "floatB 4.5s ease-in-out infinite" }}>
              <ellipse cx="184" cy="318" rx="30" ry="6" fill="#c8bdb0" opacity="0.4"/>
              {/* legs */}
              <rect x="170" y="260" width="14" height="52" rx="6" fill="#2d3a4a"/>
              <rect x="188" y="260" width="14" height="52" rx="6" fill="#2d3a4a"/>
              {/* shoes */}
              <ellipse cx="177" cy="313" rx="12" ry="5" fill="#1a1a2e"/>
              <ellipse cx="195" cy="313" rx="12" ry="5" fill="#1a1a2e"/>
              {/* body / top — dark teal */}
              <rect x="162" y="178" width="52" height="85" rx="12" fill="#4a5a6a"/>
              {/* books held against chest */}
              <rect x="168" y="210" width="30" height="38" rx="4" fill="#d9911e" stroke="#b8740f" strokeWidth="1"/>
              <rect x="172" y="214" width="2" height="30" fill="#b8740f" opacity="0.6"/>
              <rect x="178" y="210" width="22" height="8" rx="2" fill="#b8740f" opacity="0.4"/>
              {/* small purse */}
              <ellipse cx="210" cy="255" rx="12" ry="10" fill="#d9911e" opacity="0.9"/>
              <line x1="198" y1="248" x2="206" y2="255" stroke="#b8740f" strokeWidth="2"/>
              {/* neck */}
              <rect x="176" y="167" width="20" height="18" rx="6" fill="#4a5a6a"/>
              {/* head */}
              <ellipse cx="186" cy="145" rx="22" ry="24" fill="#f0c89a"/>
              {/* hair */}
              <ellipse cx="186" cy="133" rx="23" ry="14" fill="#231c26"/>
              <rect x="163" y="133" width="8" height="40" rx="4" fill="#231c26"/>
              <rect x="207" y="133" width="8" height="40" rx="4" fill="#231c26"/>
              {/* glasses */}
              <circle cx="180" cy="144" r="7" fill="none" stroke="#8c8591" strokeWidth="2"/>
              <circle cx="193" cy="144" r="7" fill="none" stroke="#8c8591" strokeWidth="2"/>
              <line x1="187" y1="144" x2="186" y2="144" stroke="#8c8591" strokeWidth="2"/>
              <line x1="173" y1="144" x2="168" y2="140" stroke="#8c8591" strokeWidth="1.5"/>
              <line x1="200" y1="144" x2="205" y2="140" stroke="#8c8591" strokeWidth="1.5"/>
              {/* face */}
              <circle cx="180" cy="143" r="2" fill="#6b4a2a"/>
              <circle cx="193" cy="143" r="2" fill="#6b4a2a"/>
              <path d="M183 154 Q186 158 190 154" stroke="#8b5a30" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </g>

            {/* ═══════════════════════════════
                STUDENT 3 — boy, yellow shirt, holding open book (second from right)
            ═══════════════════════════════ */}
            <g style={{ animation: "floatA 3.8s ease-in-out infinite", animationDelay: "0.6s" }}>
              <ellipse cx="316" cy="318" rx="30" ry="6" fill="#c8bdb0" opacity="0.4"/>
              {/* legs */}
              <rect x="302" y="260" width="14" height="52" rx="6" fill="#3a3550"/>
              <rect x="320" y="260" width="14" height="52" rx="6" fill="#3a3550"/>
              {/* shoes */}
              <ellipse cx="309" cy="313" rx="12" ry="5" fill="#231c26"/>
              <ellipse cx="327" cy="313" rx="12" ry="5" fill="#231c26"/>
              {/* shirt — white with yellow collar */}
              <rect x="296" y="178" width="52" height="85" rx="12" fill="#f8f4ee"/>
              <rect x="306" y="178" width="12" height="20" rx="4" fill="#d9911e" opacity="0.5"/>
              {/* open book held out */}
              <rect x="310" y="210" width="52" height="36" rx="4" fill="#d9911e"/>
              <line x1="336" y1="210" x2="336" y2="246" stroke="#b8740f" strokeWidth="2"/>
              <rect x="314" y="216" width="20" height="4" rx="2" fill="#b8740f" opacity="0.5"/>
              <rect x="314" y="224" width="16" height="4" rx="2" fill="#b8740f" opacity="0.4"/>
              <rect x="314" y="232" width="18" height="4" rx="2" fill="#b8740f" opacity="0.35"/>
              <rect x="340" y="216" width="18" height="4" rx="2" fill="#b8740f" opacity="0.5"/>
              <rect x="340" y="224" width="14" height="4" rx="2" fill="#b8740f" opacity="0.4"/>
              {/* arm holding book */}
              <rect x="284" y="195" width="14" height="38" rx="6" fill="#f0c89a" transform="rotate(-10 284 195)"/>
              <rect x="348" y="195" width="14" height="38" rx="6" fill="#f0c89a" transform="rotate(10 348 195)"/>
              {/* neck */}
              <rect x="308" y="167" width="20" height="18" rx="6" fill="#f8f4ee"/>
              {/* head */}
              <ellipse cx="318" cy="145" rx="22" ry="24" fill="#f0c89a"/>
              {/* hair */}
              <ellipse cx="318" cy="128" rx="21" ry="10" fill="#231c26"/>
              <rect x="296" y="130" width="6" height="20" rx="3" fill="#231c26"/>
              {/* face */}
              <circle cx="311" cy="144" r="2.5" fill="#6b4a2a"/>
              <circle cx="325" cy="144" r="2.5" fill="#6b4a2a"/>
              <path d="M311 154 Q318 160 325 154" stroke="#8b5a30" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </g>

            {/* ═══════════════════════════════
                STUDENT 4 — dark skin, hoodie, reading book (far right)
            ═══════════════════════════════ */}
            <g style={{ animation: "floatB 5s ease-in-out infinite", animationDelay: "0.3s" }}>
              <ellipse cx="410" cy="318" rx="30" ry="6" fill="#c8bdb0" opacity="0.4"/>
              {/* legs */}
              <rect x="393" y="258" width="14" height="54" rx="6" fill="#8b4513" opacity="0.9"/>
              <rect x="411" y="258" width="14" height="54" rx="6" fill="#2d3a4a"/>
              {/* shoes */}
              <ellipse cx="400" cy="313" rx="13" ry="5" fill="#1a1a2e"/>
              <ellipse cx="418" cy="313" rx="13" ry="5" fill="#231c26"/>
              {/* hoodie body — dark */}
              <rect x="386" y="178" width="52" height="84" rx="12" fill="#3a4a5a"/>
              {/* kangaroo pocket */}
              <rect x="398" y="228" width="28" height="20" rx="6" fill="#2d3a4a"/>
              {/* book being read */}
              <rect x="380" y="208" width="38" height="48" rx="4" fill="#d9911e" transform="rotate(-8 380 208)"/>
              <rect x="398" y="208" width="2" height="48" fill="#b8740f" transform="rotate(-8 380 208)"/>
              {/* backpack straps */}
              <rect x="434" y="186" width="8" height="55" rx="4" fill="#2d3a4a"/>
              {/* neck */}
              <rect x="400" y="167" width="18" height="18" rx="6" fill="#3a4a5a"/>
              {/* head */}
              <ellipse cx="409" cy="145" rx="22" ry="24" fill="#b87050"/>
              {/* curly hair */}
              <ellipse cx="409" cy="128" rx="23" ry="13" fill="#231c26"/>
              <circle cx="390" cy="132" r="8" fill="#231c26"/>
              <circle cx="400" cy="126" r="8" fill="#231c26"/>
              <circle cx="412" cy="123" r="8" fill="#231c26"/>
              <circle cx="424" cy="127" r="8" fill="#231c26"/>
              <circle cx="430" cy="135" r="7" fill="#231c26"/>
              {/* face */}
              <circle cx="403" cy="144" r="2.5" fill="#6b3010"/>
              <circle cx="416" cy="144" r="2.5" fill="#6b3010"/>
              <path d="M403 154 Q409 159 416 154" stroke="#8b4020" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </g>

            {/* decorative leaf / plant bottom left */}
            <ellipse cx="22" cy="310" rx="18" ry="8" fill="#c8c0b5" opacity="0.5" transform="rotate(-30 22 310)"/>
            <ellipse cx="12" cy="295" rx="16" ry="7" fill="#c8c0b5" opacity="0.4" transform="rotate(-45 12 295)"/>
            {/* decorative leaf bottom right */}
            <ellipse cx="478" cy="310" rx="18" ry="8" fill="#c8c0b5" opacity="0.5" transform="rotate(30 478 310)"/>
            <ellipse cx="488" cy="295" rx="16" ry="7" fill="#c8c0b5" opacity="0.4" transform="rotate(45 488 295)"/>
          </svg>

          {/* Attribution — required by Storyset */}
          <p style={{ margin: "8px 0 0", fontSize: "0.65rem", color: "var(--pl-ink-faint)", textAlign: "center", fontFamily: "Matter, sans-serif" }}>
            Illustration style inspired by{" "}
            <a href="https://storyset.com/people" target="_blank" rel="noopener noreferrer" style={{ color: "var(--pl-honey-deep)", textDecoration: "none" }}>
              Storyset
            </a>
          </p>
        </div>

        {/* Floating stats */}
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
          {[
            { label: "10,000+", sub: "Verified tutors" },
            { label: "30,000+", sub: "Students taught" },
            { label: "4.9★", sub: "Average rating" },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "rgba(255,255,255,0.80)", border: "1px solid var(--pl-line)", borderRadius: 12, padding: "10px 16px", textAlign: "center", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", boxShadow: "0 4px 16px rgba(35,28,38,0.07)" }}>
              <p style={{ margin: 0, fontSize: "1.0625rem", fontWeight: 700, color: "var(--pl-ink)", fontFamily: "'Season Mix', Georgia, serif", letterSpacing: "-0.02em" }}>{stat.label}</p>
              <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: "var(--pl-ink-faint)", fontFamily: "Matter, sans-serif" }}>{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Tagline */}
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 380 }}>
          <h2 style={{ fontFamily: "'Season Mix', Georgia, serif", fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)", fontWeight: 400, color: "var(--pl-ink)", margin: "0 0 10px", letterSpacing: "-0.025em", lineHeight: 1.15 }}>
            Find your perfect tutor on HomeGuru.
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "var(--pl-ink-soft)", margin: 0, lineHeight: 1.65 }}>
            Join 30,000+ students learning 1-on-1 with expert tutors across CBSE, ICSE, IB, JEE, NEET, Coding &amp; Languages.
          </p>
        </div>

        <style>{`
          @keyframes floatA {
            0%, 100% { transform: translateY(0px); }
            50%       { transform: translateY(-8px); }
          }
          @keyframes floatB {
            0%, 100% { transform: translateY(-4px); }
            50%       { transform: translateY(4px); }
          }
          @keyframes clockMinute {
            from { transform: rotate(0deg); }
            to   { transform: rotate(360deg); }
          }
          @keyframes clockHour {
            from { transform: rotate(0deg); }
            to   { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
}
