import {
    j as e
} from "./jsx-runtime.D3GSbgeI.js";
import {
    r
} from "./index.Cs-REvGi.js";
import {
    s as q
} from "./CheckCircle.es.BMpHQQ0o.js";
import "./index.yBjzXJbu.js";
import "./IconBase.es.--QYPY0V.js";
const s = "Matter, sans-serif",
    A = '"Season Mix", sans-serif',
    o = (n, i) => `<a href="${n}" style="color:#F97316;text-decoration:underline;text-underline-offset:2px;font-weight:500">${i}</a>`,
    T = [
        [/^(hello|hi|hey|hola|namaste|good\s*(morning|evening|afternoon))/i, "Hey there! I'm Guru AI, your HomeGuru assistant. Whether you're looking for a tutor or want to start teaching, I've got you covered. What would you like to know?"],
        [/(math|maths|science|english|hindi|physics|chemistry|biology|coding|music|chess).*(price|cost|fee|pay|how much|under|budget|cheap|rs|rupee|\d+)|(price|cost|fee|pay|how much|under|budget|cheap|rs|rupee|\d+).*(math|maths|science|english|hindi|physics|chemistry|biology|coding|music|chess)/i, `Yes! Tutors for all subjects including Maths, Science, English, and more are available starting from just Rs.199 per session. You can filter by budget when searching. ${o("/find-tutor","Find tutors by budget")}`],
        [/what.*homeguru|who.*homeguru|about homeguru|tell me about/i, `HomeGuru is India's number 1 platform for live 1-on-1 online tutoring. We have 10,000+ verified tutors across 100+ subjects and have helped 30,000+ students learn better from home. ${o("/about-us","Learn more about us")}`],
        [/price|cost|fee|pay|charge|how much|afford|under|budget|cheap|expensive|rs\.|rupee|\d+.*tutor|tutor.*\d+/i, `Sessions start from just Rs.199! Pricing depends on the subject and tutor experience. You can browse and compare tutors before booking anything. ${o("/find-tutor","See tutor pricing")}`],
        [/demo|trial|free.*class|first.*class|try.*class/i, `Great news! Every tutor on HomeGuru offers a free demo session. No payment, no commitment. Just show up and see if it is the right fit. ${o("/find-tutor","Book your free demo")}`],
        [/subject|what.*learn|what.*teach|what.*offer|which subject|math|maths|science|english|hindi|physics|chemistry|biology|history|geography|coding|music|chess|tutor for/i, `We cover 100+ subjects including Maths, Science, English, Coding, Music, Chess, JEE, NEET, IELTS, UPSC, and 20+ languages. If you can think of it, we probably have a tutor for it! ${o("/find-tutor","Explore all subjects")}`],
        [/how.*work|how.*start|get started|process|step/i, `Super simple! Here is how it works:<br/><br/>1. Browse tutors and shortlist your favourites<br/>2. Book a free demo session<br/>3. Start regular 1-on-1 sessions at your pace<br/><br/>${o("/student-signup","Create your free account")}`],
        [/safe|secure|verify|trust|background|legit|real/i, `Every tutor goes through a strict verification process including government ID check, qualification review, and a live teaching test. You are in safe hands. ${o("/about-us","See how we verify tutors")}`],
        [/become.*tutor|join.*tutor|teach.*here|apply.*tutor|earn.*teach|tutor.*job/i, `Thousands of tutors are already earning on HomeGuru! Set your own schedule, teach from home, and grow your student base. Registration is just Rs.599 per year. ${o("/become-a-tutor","Apply as a tutor today")}`],
        [/earn|salary|income|how much.*tutor|tutor.*earn|payment.*tutor/i, `Tutors on HomeGuru earn anywhere from Rs.300 to Rs.2000 per hour depending on subject and experience. Many tutors earn a full-time income here! ${o("/become-a-tutor","Start teaching today")}`],
        [/find.*tutor|search.*tutor|looking.*tutor|need.*tutor|best.*tutor/i, `Finding the right tutor is easy! Search by subject, city, language, rating, and budget. With 10,000+ verified tutors, you will find your perfect match. ${o("/find-tutor","Find your tutor now")}`],
        [/online|offline|home.*tutor|in.*person|physical.*class/i, "HomeGuru specialises in live 1-on-1 online sessions via video call. Learn from the comfort of your home, anytime, from anywhere in India."],
        [/cbse|icse|ib|igcse|board|state board|syllabus/i, `We support all major boards including CBSE, ICSE, IB, IGCSE, and all state boards. Just tell us your board and we will match you with the right tutor. ${o("/find-tutor","Search by board")}`],
        [/jee|neet|upsc|clat|cat|gate|sat|ielts|toefl|gre|gmat|nda|ssc|exam.*prep|competitive/i, `We have specialist tutors for JEE, NEET, UPSC, CLAT, CAT, GATE, SAT, IELTS, TOEFL, GRE, GMAT and more. Crack your exam with the right guidance! ${o("/find-tutor","Browse exam prep tutors")}`],
        [/schedule|timing|time|flexible|weekend|morning|evening|availability/i, "Tutors are available 7 days a week including mornings, evenings, and weekends. You pick the time that works best for you."],
        [/duration|long.*session|how.*long|minutes|hour.*session/i, "Most sessions are 45 minutes to 1 hour long. You can discuss the duration directly with your tutor when booking."],
        [/age|grade|class|kid|child|adult|school|college|university/i, "HomeGuru is for everyone! From Class 1 kids to college students and working adults looking to upskill or crack competitive exams."],
        [/language|hindi|english.*medium|tamil|telugu|marathi|gujarati|teach.*language/i, `We offer tutoring in 20+ languages including Hindi, Tamil, Telugu, Marathi, French, German, Spanish, and Japanese. ${o("/find-tutor","Find language tutors")}`],
        [/how many tutor|total tutor|how many student/i, "We have 10,000+ verified tutors, 30,000+ happy students, and over 3 lakh teaching hours completed. The community keeps growing every day!"],
        [/rating|review|google|trustworthy|feedback|score/i, `HomeGuru is rated 4.9 stars on Google with 1,200+ verified reviews. ${o("https://maps.app.goo.gl/5CL2xmRbKaGU1Uyy5","Read real reviews")}`],
        [/payment|razorpay|upi|card|bank|gpay|paytm|how.*pay/i, "We accept all major payment methods including UPI, credit/debit cards, net banking, GPay, and Paytm. All payments are secured by Razorpay."],
        [/refund|cancel|money.*back|cancellation/i, `We have a transparent refund policy. If you are not satisfied after a demo or paid session, you can request a refund. ${o("/refund-policy","View our refund policy")}`],
        [/privacy|data|personal.*info|secure.*data/i, `Your data is completely secure with us. We never share your personal information with third parties. ${o("/privacy-policy","Read our privacy policy")}`],
        [/terms|condition|agreement|rules/i, `You can read all the details in our terms of use. ${o("/terms-of-use","Read terms of use")}`],
        [/contact|support|help|email|phone|call|reach|whatsapp/i, `You can reach our support team at ${o("mailto:support@homeguruworld.com","support@homeguruworld.com")} or call us at ${o("tel:+919001990019","+91 90019 90019")}. We are available all days, 10am to 7pm.`],
        [/login|sign.*in|my account|dashboard|forgot.*password/i, `You can sign in to your dashboard here. ${o("/student-signup","Go to dashboard")}`],
        [/sign.*up|register|create.*account|new.*account/i, `Joining is free and takes less than a minute! ${o("/student-signup","Sign up as a student")} or ${o("/become-a-tutor","join as a tutor")}.`],
        [/app|mobile|android|ios|play.*store|app.*store|download/i, "HomeGuru has a mobile app for both students and tutors. Just search for HomeGuru on the Play Store or App Store and download it for free."],
        [/reward|refer|referral|cashback|bonus/i, `Refer your friends and earn credits you can use for sessions! ${o("/rewards","Check the rewards program")}`],
        [/blog|article|tip|resource|read|study.*tip/i, `Our blog has some really useful study tips, tutor stories, and education insights. ${o("/blogs","Check out the blog")}`],
        [/career|job|hiring|work.*homeguru|join.*team/i, `We are always looking for talented people to join the HomeGuru team! ${o("/careers","View open positions")}`],
        [/./, `Our support team would be the best people to help you with this! Reach them at ${o("mailto:support@homeguruworld.com","support@homeguruworld.com")} or call ${o("tel:+919001990019","+91 90019 90019")} — all days, 10am to 7pm.`]
    ],
    K = /become.*tutor|join.*tutor|teach.*here|apply.*tutor|earn.*teach|tutor.*job|earn|salary|income|tutor.*earn/i;

function _(n) {
    return K.test(n) ? "Tutor" : "Student"
}

function V(n, i, l, f) {
    try {
        fetch("https://homeguru-lead-webhooks.varun-yadav.workers.dev/api/crm/webhooks/leads?source=website", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: n,
                phone: i,
                source: "guru-ai-chat",
                type: l === "Tutor" ? "Tutor Form" : "Student Form",
                autoAssign: !0
            })
        })
    } catch {}
}

function W(n) {
    for (const [i, l] of T)
        if (i.test(n)) return l;
    return T[T.length - 1][1]
}
const Q = ["How do I find a tutor?", "What subjects do you offer?", "How much does it cost?", "Can I get a free demo?", "How do I become a tutor?", "How do I contact support?"];

function re() {
    const [n, i] = r.useState(!1), [l, f] = r.useState(!1), [d, C] = r.useState(""), [u, I] = r.useState([]), [m, F] = r.useState(!1), p = r.useRef(null), N = r.useRef(null), [H, x] = r.useState(!1), [b, z] = r.useState(""), [y, E] = r.useState(""), [M, G] = r.useState(!1), w = r.useRef(null);
    r.useEffect(() => {
        const t = a => {
            w.current && !w.current.contains(a.target) && x(!1)
        };
        return document.addEventListener("mousedown", t), () => document.removeEventListener("mousedown", t)
    }, []);
    const L = () => {
            !b.trim() || !y.trim() || (fetch("https://homeguru-lead-webhooks.varun-yadav.workers.dev/api/crm/webhooks/leads?source=website", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: b.trim(),
                    phone: y.trim(),
                    source: "support-callback",
                    type: "Student Form",
                    autoAssign: !0
                })
            }).catch(() => {}), G(!0), setTimeout(() => {
                x(!1), G(!1), z(""), E("")
            }, 2200))
        },
        [Y, O] = r.useState(!1),
        [c, R] = r.useState(!1),
        [g, P] = r.useState(""),
        [k, B] = r.useState(""),
        $ = r.useRef("");
    r.useEffect(() => {
        p.current && (p.current.scrollTop = p.current.scrollHeight)
    }, [u, m]), r.useEffect(() => {
        n && setTimeout(() => N.current ? .focus(), 350)
    }, [n]);
    const D = () => {
            f(!0), setTimeout(() => {
                i(!1), f(!1)
            }, 280)
        },
        h = (t, a = 800) => {
            F(!0), setTimeout(() => {
                I(S => [...S, {
                    role: "bot",
                    text: t
                }]), F(!1)
            }, a + Math.random() * 400)
        },
        U = () => {
            if (!g.trim() || !k.trim()) return;
            const t = $.current,
                a = _(t);
            V(g.trim(), k.trim(), a), O(!0), R(!1), h(`Thanks ${g.trim()}! Our team will reach out shortly.`), setTimeout(() => h("Meanwhile, feel free to ask me anything — tutors, subjects, pricing, demos, and more!"), 1400)
        },
        v = t => {
            const a = t.trim();
            if (!(!a || c)) {
                if (I(S => [...S, {
                        role: "user",
                        text: a
                    }]), C(""), !Y) {
                    $.current = a, h(W(a)), setTimeout(() => R(!0), 1600);
                    return
                }
                h(W(a))
            }
        },
        J = t => {
            t.key === "Enter" && !t.shiftKey && (t.preventDefault(), v(d))
        },
        j = d.trim().length > 0;
    return e.jsxs(e.Fragment, {
        children: [e.jsx("style", {
            children: `
        /* ── FAB ── */
        .gc-fab {
          position: fixed; bottom: 28px; right: 28px; z-index: 99999;
          height: 48px; border-radius: 999px;
          border: 1px solid #e8e8e8; cursor: pointer;
          background: #fff;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 0 18px 0 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06);
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .gc-fab:hover { box-shadow: 0 6px 28px rgba(0,0,0,0.14); transform: translateY(-1px); }
        .gc-fab:active { transform: scale(0.97); }
        .gc-fab img { width: 24px; height: 24px; object-fit: contain; flex-shrink: 0; }
        .gc-fab-label { font-family: ${s}; font-size: 13px; font-weight: 500; color: #1f1f1f; white-space: nowrap; }
        .gc-fab-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #34A853; flex-shrink: 0;
        }

        /* ── Panel ── */
        .gc-panel {
          position: fixed; bottom: 92px; right: 28px; z-index: 99999;
          width: 420px; max-width: calc(100vw - 20px);
          height: 600px; max-height: calc(100vh - 120px);
          border-radius: 24px; overflow: hidden;
          display: flex; flex-direction: column;
          background: #fff;
          border: 1px solid #e8e8e8;
          box-shadow: 0 8px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06);
          animation: gcIn 0.35s cubic-bezier(0.16,1,0.3,1) both;
        }
        .gc-panel.gc-out { animation: gcOut 0.25s ease-in both; pointer-events: none; }

        /* ── Header ── */
        .gc-hdr {
          padding: 14px 16px 12px;
          display: flex; align-items: center; justify-content: space-between;
          border-bottom: 1px solid #f0f0f0; flex-shrink: 0;
          background: #fff;
        }

        /* ── Body ── */
        .gc-body {
          flex: 1; overflow-y: auto;
          padding: 0; display: flex; flex-direction: column;
          background: #fff;
        }
        .gc-body::-webkit-scrollbar { width: 0; }

        /* ── Welcome ── */
        .gc-welcome {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 32px 24px 24px;
          animation: gcFadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both;
        }

        /* ── Messages ── */
        .gc-msgs { padding: 20px 16px; display: flex; flex-direction: column; gap: 16px; }
        .gc-msg-row { display: flex; gap: 10px; align-items: flex-start; animation: gcFadeUp 0.3s cubic-bezier(0.16,1,0.3,1) both; }
        .gc-msg-row.user { flex-direction: row-reverse; }

        /* ── Suggestion chips ── */
        .gc-sugg {
          padding: 4px 0 16px; display: flex; flex-wrap: wrap; gap: 8px;
          justify-content: center;
        }
        .gc-sugg-btn {
          font-family: ${s}; font-size: 12px; font-weight: 400;
          color: #444; background: #fff;
          border: 1px solid #e0e0e0; border-radius: 999px;
          padding: 7px 14px; cursor: pointer;
          transition: border-color 0.15s, background 0.15s;
          white-space: nowrap;
        }
        .gc-sugg-btn:hover { border-color: #bbb; background: #fafafa; }

        /* ── Input ── */
        .gc-input-wrap {
          padding: 10px 14px 14px; flex-shrink: 0;
          border-top: 1px solid #f0f0f0; background: #fff;
        }
        .gc-input-inner {
          display: flex; align-items: center; gap: 8px;
          background: #f8f8f8; border: 1px solid #e8e8e8;
          border-radius: 16px; padding: 10px 10px 10px 14px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .gc-input-inner:focus-within {
          border-color: #ccc;
          box-shadow: 0 0 0 3px rgba(0,0,0,0.04);
        }
        .gc-textarea {
          flex: 1; border: none; background: transparent; outline: none; resize: none;
          font-family: ${s}; font-size: 13.5px; color: #1f1f1f;
          line-height: 1.5; max-height: 100px; min-height: 20px;
          padding: 0;
        }
        .gc-textarea::placeholder { color: #bbb; }
        .gc-send {
          width: 34px; height: 34px; border-radius: 10px; border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; flex-shrink: 0;
          transition: background 0.15s, transform 0.15s;
        }
        .gc-send:active { transform: scale(0.92); }

        /* ── Typing dots ── */
        .gc-dot { width: 6px; height: 6px; border-radius: 50%; background: #ccc; display: inline-block; }
        .gc-dot:nth-child(1) { animation: gcDot 1.2s ease-in-out infinite 0s; }
        .gc-dot:nth-child(2) { animation: gcDot 1.2s ease-in-out infinite 0.2s; }
        .gc-dot:nth-child(3) { animation: gcDot 1.2s ease-in-out infinite 0.4s; }

        /* ── Close btn ── */
        .gc-close {
          width: 32px; height: 32px; border-radius: 50%; border: none;
          background: transparent; cursor: pointer; color: #999;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.15s, color 0.15s;
        }
        .gc-close:hover { background: #f5f5f5; color: #444; }

        /* ── Keyframes ── */
        @keyframes gcFabIn { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes gcIn { from { opacity: 0; transform: translateY(16px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes gcOut { from { opacity: 1; transform: translateY(0) scale(1); } to { opacity: 0; transform: translateY(12px) scale(0.97); } }
        @keyframes gcFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes gcDot { 0%,60%,100% { transform: scale(0.6); opacity: 0.3; } 30% { transform: scale(1); opacity: 1; } }

        @media (max-width: 480px) {
          .gc-fab { bottom: 20px; right: 16px; }
          .gc-panel { bottom: 0; right: 0; left: 0; width: 100%; max-width: 100%; height: 92vh; max-height: 92vh; border-radius: 20px 20px 0 0; }
          .gc-support-fab { bottom: 80px; right: 16px; }
          .gc-support-popup { right: 16px; bottom: 136px; width: calc(100vw - 32px); }
        }
        .gc-support-fab {
          position: fixed; bottom: 88px; right: 28px; z-index: 99999;
          height: 48px; border-radius: 999px;
          border: 1px solid #e8e8e8; cursor: pointer;
          background: #fff;
          display: flex; align-items: center; gap: 8px;
          padding: 0 18px 0 14px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06);
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .gc-support-fab:hover { box-shadow: 0 6px 28px rgba(0,0,0,0.14); transform: translateY(-1px); }
        .gc-support-fab:active { transform: scale(0.97); }
        .gc-support-popup {
          position: fixed; bottom: 152px; right: 28px; z-index: 99999;
          width: 260px; background: #fff; border-radius: 16px;
          border: 1px solid rgba(0,0,0,0.10);
          box-shadow: 0 8px 32px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.05);
          overflow: hidden;
          animation: gcIn 0.22s cubic-bezier(0.16,1,0.3,1) both;
        }
        .gc-support-input {
          width: 100%; font-family: Matter, sans-serif; font-size: 13px;
          padding: 9px 12px; border-radius: 8px;
          border: 1px solid rgba(0,0,0,0.12); outline: none;
          color: #1d1d1f; background: transparent; box-sizing: border-box;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .gc-support-input:focus { border-color: rgba(0,0,0,0.22); box-shadow: 0 0 0 3px rgba(0,0,0,0.04); }
        .gc-support-input::placeholder { color: #bbb; }

        /* Credentials card */
        .gc-creds-card {
          margin: 8px 16px;
          padding: 16px;
          border-radius: 16px;
          border: 1px solid #e8e8e8;
          background: #fff;
          display: flex;
          flex-direction: column;
          gap: 10px;
          animation: gcFadeUp 0.3s cubic-bezier(0.16,1,0.3,1) both;
        }
        .gc-creds-input {
          width: 100%; font-family: Matter, sans-serif; font-size: 13px;
          padding: 9px 12px; border-radius: 8px;
          border: 1px solid rgba(0,0,0,0.12); outline: none;
          color: #1d1d1f; background: transparent; box-sizing: border-box;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .gc-creds-input:focus { border-color: rgba(0,0,0,0.22); box-shadow: 0 0 0 3px rgba(0,0,0,0.04); }
        .gc-creds-input::placeholder { color: #bbb; }
      `
        }), e.jsxs("div", {
            ref: w,
            children: [e.jsxs("button", {
                className: "gc-support-fab",
                onClick: () => x(t => !t),
                children: [e.jsx("svg", {
                    width: "15",
                    height: "15",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "#1d1d1f",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    style: {
                        opacity: .7,
                        flexShrink: 0
                    },
                    children: e.jsx("path", {
                        d: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                    })
                }), e.jsx("span", {
                    style: {
                        fontFamily: s,
                        fontSize: 13,
                        fontWeight: 500,
                        color: "#1d1d1f",
                        whiteSpace: "nowrap"
                    },
                    children: "Having trouble?"
                })]
            }), H && e.jsx("div", {
                className: "gc-support-popup",
                children: M ? e.jsxs("div", {
                    style: {
                        padding: "24px 16px",
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 8
                    },
                    children: [e.jsx(q, {
                        size: 28,
                        weight: "fill",
                        style: {
                            color: "#22c55e"
                        }
                    }), e.jsx("p", {
                        style: {
                            fontFamily: s,
                            fontSize: 13,
                            fontWeight: 600,
                            color: "#1d1d1f",
                            margin: 0,
                            letterSpacing: "-0.01em"
                        },
                        children: "We'll call you back!"
                    }), e.jsx("p", {
                        style: {
                            fontFamily: s,
                            fontSize: 12,
                            color: "#86868b",
                            margin: 0
                        },
                        children: "Our team will reach out shortly."
                    })]
                }) : e.jsxs("div", {
                    style: {
                        padding: "14px 14px 14px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 8
                    },
                    children: [e.jsx("p", {
                        style: {
                            fontFamily: s,
                            fontSize: 13,
                            fontWeight: 600,
                            color: "#1d1d1f",
                            margin: "0 0 2px",
                            letterSpacing: "-0.01em"
                        },
                        children: "Need help?"
                    }), e.jsx("p", {
                        style: {
                            fontFamily: s,
                            fontSize: 12,
                            color: "#86868b",
                            margin: "0 0 4px",
                            lineHeight: 1.5
                        },
                        children: "Call us directly or fill the form and we'll call you back."
                    }), e.jsxs("a", {
                        href: "tel:+919001990019",
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "9px 12px",
                            borderRadius: 8,
                            border: "1px solid rgba(0,0,0,0.12)",
                            textDecoration: "none",
                            transition: "background 0.12s"
                        },
                        onMouseEnter: t => t.currentTarget.style.background = "#f5f5f7",
                        onMouseLeave: t => t.currentTarget.style.background = "transparent",
                        children: [e.jsx("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "#1d1d1f",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            style: {
                                opacity: .7,
                                flexShrink: 0
                            },
                            children: e.jsx("path", {
                                d: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                            })
                        }), e.jsx("span", {
                            style: {
                                fontFamily: s,
                                fontSize: 13,
                                fontWeight: 500,
                                color: "#1d1d1f",
                                letterSpacing: "-0.01em"
                            },
                            children: "+91 90019 90019"
                        })]
                    }), e.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 8
                        },
                        children: [e.jsx("div", {
                            style: {
                                flex: 1,
                                height: 1,
                                background: "rgba(0,0,0,0.07)"
                            }
                        }), e.jsx("span", {
                            style: {
                                fontFamily: s,
                                fontSize: 11,
                                color: "#bbb"
                            },
                            children: "or"
                        }), e.jsx("div", {
                            style: {
                                flex: 1,
                                height: 1,
                                background: "rgba(0,0,0,0.07)"
                            }
                        })]
                    }), e.jsx("input", {
                        type: "text",
                        placeholder: "Full name",
                        className: "gc-support-input",
                        value: b,
                        onChange: t => z(t.target.value)
                    }), e.jsx("input", {
                        type: "tel",
                        placeholder: "Phone number",
                        className: "gc-support-input",
                        value: y,
                        onChange: t => E(t.target.value)
                    }), e.jsx("button", {
                        onClick: L,
                        style: {
                            width: "100%",
                            fontFamily: s,
                            fontSize: 13,
                            fontWeight: 500,
                            padding: "9px",
                            borderRadius: 8,
                            background: "#1d1d1f",
                            color: "#fff",
                            border: "none",
                            cursor: "pointer",
                            letterSpacing: "-0.01em",
                            transition: "opacity 0.15s"
                        },
                        onMouseEnter: t => t.currentTarget.style.opacity = "0.75",
                        onMouseLeave: t => t.currentTarget.style.opacity = "1",
                        children: "Request a callback"
                    })]
                })
            })]
        }), !n && e.jsxs("button", {
            className: "gc-fab",
            onClick: () => i(!0),
            "aria-label": "Open Guru AI",
            children: [e.jsx("img", {
                src: "/guruai.png",
                alt: "Guru AI"
            }), e.jsx("span", {
                className: "gc-fab-label",
                children: "Guru AI"
            }), e.jsx("span", {
                className: "gc-fab-dot"
            })]
        }), n && e.jsxs("div", {
            className: `gc-panel${l?" gc-out":""}`,
            children: [e.jsxs("div", {
                className: "gc-hdr",
                children: [e.jsxs("div", {
                    style: {
                        display: "flex",
                        alignItems: "center",
                        gap: 10
                    },
                    children: [e.jsx("img", {
                        src: "/guruai.png",
                        alt: "",
                        style: {
                            width: 28,
                            height: 28,
                            objectFit: "contain"
                        }
                    }), e.jsxs("div", {
                        children: [e.jsx("p", {
                            style: {
                                fontFamily: A,
                                fontSize: 15,
                                fontWeight: 400,
                                color: "#1f1f1f",
                                margin: 0,
                                letterSpacing: "-0.01em"
                            },
                            children: "Guru AI"
                        }), e.jsx("p", {
                            style: {
                                fontFamily: s,
                                fontSize: 11,
                                color: "#BDBDBD",
                                margin: 0
                            },
                            children: "by HomeGuru"
                        })]
                    })]
                }), e.jsx("button", {
                    className: "gc-close",
                    onClick: D,
                    children: e.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        children: e.jsx("path", {
                            d: "M18 6 6 18M6 6l12 12"
                        })
                    })
                })]
            }), e.jsxs("div", {
                ref: p,
                className: "gc-body",
                children: [u.length === 0 && !m && e.jsxs("div", {
                    className: "gc-welcome",
                    children: [e.jsx("div", {
                        style: {
                            width: 56,
                            height: 56,
                            borderRadius: 18,
                            background: "#f8f8f8",
                            border: "1px solid #ebebeb",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginBottom: 16
                        },
                        children: e.jsx("img", {
                            src: "/guruai.png",
                            alt: "",
                            style: {
                                width: 32,
                                height: 32,
                                objectFit: "contain"
                            }
                        })
                    }), e.jsxs("p", {
                        style: {
                            fontFamily: A,
                            fontSize: 22,
                            fontWeight: 400,
                            color: "#1f1f1f",
                            margin: "0 0 8px",
                            letterSpacing: "-0.02em",
                            textAlign: "center"
                        },
                        children: ["Hi, I'm ", e.jsx("span", {
                            style: {
                                color: "#F97316"
                            },
                            children: "Guru AI"
                        })]
                    }), e.jsx("p", {
                        style: {
                            fontFamily: s,
                            fontSize: 13,
                            color: "#999",
                            margin: "0 0 28px",
                            textAlign: "center",
                            lineHeight: 1.6,
                            maxWidth: 260
                        },
                        children: "Your HomeGuru assistant. Ask me anything."
                    }), e.jsx("div", {
                        className: "gc-sugg",
                        children: Q.map(t => e.jsx("button", {
                            className: "gc-sugg-btn",
                            onClick: () => v(t),
                            children: t
                        }, t))
                    })]
                }), u.length > 0 && e.jsxs("div", {
                    className: "gc-msgs",
                    children: [u.map((t, a) => e.jsxs("div", {
                        className: `gc-msg-row${t.role==="user"?" user":""}`,
                        children: [t.role === "bot" && e.jsx("div", {
                            style: {
                                width: 28,
                                height: 28,
                                borderRadius: 8,
                                background: "#f8f8f8",
                                border: "1px solid #ebebeb",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                marginTop: 2
                            },
                            children: e.jsx("img", {
                                src: "/guruai.png",
                                alt: "",
                                style: {
                                    width: 16,
                                    height: 16,
                                    objectFit: "contain"
                                }
                            })
                        }), e.jsx("div", {
                            style: {
                                maxWidth: "78%",
                                padding: (t.role === "user", "10px 14px"),
                                borderRadius: t.role === "user" ? "18px 4px 18px 18px" : "4px 18px 18px 18px",
                                background: t.role === "user" ? "#f8f8f8" : "#fff",
                                border: "1px solid #ebebeb",
                                fontFamily: s,
                                fontSize: 13.5,
                                color: "#1f1f1f",
                                lineHeight: 1.65
                            },
                            children: t.role === "user" ? t.text : e.jsx("span", {
                                dangerouslySetInnerHTML: {
                                    __html: t.text
                                }
                            })
                        })]
                    }, a)), m && e.jsxs("div", {
                        className: "gc-msg-row",
                        children: [e.jsx("div", {
                            style: {
                                width: 28,
                                height: 28,
                                borderRadius: 8,
                                background: "#f8f8f8",
                                border: "1px solid #ebebeb",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                marginTop: 2
                            },
                            children: e.jsx("img", {
                                src: "/guruai.png",
                                alt: "",
                                style: {
                                    width: 16,
                                    height: 16,
                                    objectFit: "contain"
                                }
                            })
                        }), e.jsxs("div", {
                            style: {
                                padding: "12px 16px",
                                borderRadius: "4px 18px 18px 18px",
                                background: "#fff",
                                border: "1px solid #ebebeb",
                                display: "flex",
                                gap: 5,
                                alignItems: "center"
                            },
                            children: [e.jsx("span", {
                                className: "gc-dot"
                            }), e.jsx("span", {
                                className: "gc-dot"
                            }), e.jsx("span", {
                                className: "gc-dot"
                            })]
                        })]
                    }), c && e.jsxs("div", {
                        className: "gc-creds-card",
                        children: [e.jsx("p", {
                            style: {
                                fontFamily: s,
                                fontSize: 13,
                                fontWeight: 600,
                                color: "#1d1d1f",
                                margin: 0,
                                letterSpacing: "-0.01em"
                            },
                            children: "Just one step!"
                        }), e.jsx("p", {
                            style: {
                                fontFamily: s,
                                fontSize: 12,
                                color: "#86868b",
                                margin: 0,
                                lineHeight: 1.5
                            },
                            children: "Share your details so we can follow up with you."
                        }), e.jsx("input", {
                            type: "text",
                            placeholder: "Your name",
                            className: "gc-creds-input",
                            value: g,
                            onChange: t => P(t.target.value)
                        }), e.jsx("input", {
                            type: "tel",
                            placeholder: "Phone number",
                            className: "gc-creds-input",
                            value: k,
                            onChange: t => B(t.target.value)
                        }), e.jsx("button", {
                            onClick: U,
                            style: {
                                width: "100%",
                                fontFamily: s,
                                fontSize: 13,
                                fontWeight: 500,
                                padding: "9px",
                                borderRadius: 8,
                                background: "#1d1d1f",
                                color: "#fff",
                                border: "none",
                                cursor: "pointer",
                                letterSpacing: "-0.01em",
                                transition: "opacity 0.15s"
                            },
                            onMouseEnter: t => t.currentTarget.style.opacity = "0.75",
                            onMouseLeave: t => t.currentTarget.style.opacity = "1",
                            children: "Continue"
                        })]
                    })]
                })]
            }), e.jsxs("div", {
                className: "gc-input-wrap",
                children: [e.jsxs("div", {
                    className: "gc-input-inner",
                    children: [e.jsx("textarea", {
                        ref: N,
                        className: "gc-textarea",
                        value: d,
                        rows: 1,
                        disabled: c,
                        onChange: t => {
                            C(t.target.value), t.target.style.height = "auto", t.target.style.height = Math.min(t.target.scrollHeight, 100) + "px"
                        },
                        onKeyDown: J,
                        placeholder: c ? "Fill in your details above…" : "Ask Guru AI..."
                    }), e.jsx("button", {
                        className: "gc-send",
                        onClick: () => v(d),
                        disabled: !j || c,
                        style: {
                            background: j && !c ? "#1f1f1f" : "transparent"
                        },
                        children: e.jsx("svg", {
                            width: "15",
                            height: "15",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: j ? "#fff" : "#ccc",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: e.jsx("path", {
                                d: "M12 19V5M5 12l7-7 7 7"
                            })
                        })
                    })]
                }), e.jsx("p", {
                    style: {
                        fontFamily: s,
                        fontSize: 10,
                        color: "#ccc",
                        textAlign: "center",
                        margin: "8px 0 0"
                    },
                    children: "Guru AI · HomeGuru"
                })]
            })]
        })]
    })
}
export {
    re as
    default
};