"use client";

import React, { useEffect, useRef, useState } from "react";

const FONT_MATTER = "Matter, sans-serif";
const FONT_SEASON = '"Season Mix", sans-serif';

const linkHtml = (href: string, label: string) =>
  `<a href="${href}" style="color:#231c26;text-decoration:underline;text-underline-offset:2px;font-weight:500">${label}</a>`;

const RESPONSES: [RegExp, string][] = [
  [
    /^(hello|hi|hey|hola|namaste|good\s*(morning|evening|afternoon))/i,
    "Hey there! I'm Guru AI, your HomeGuru assistant. Whether you're looking for a tutor or want to start teaching, I've got you covered. What would you like to know?",
  ],
  [
    /(math|maths|science|english|hindi|physics|chemistry|biology|coding|music|chess).*(price|cost|fee|pay|how much|under|budget|cheap|rs|rupee|\d+)|(price|cost|fee|pay|how much|under|budget|cheap|rs|rupee|\d+).*(math|maths|science|english|hindi|physics|chemistry|biology|coding|music|chess)/i,
    `Yes! Tutors for all subjects including Maths, Science, English, and more are available starting from just Rs.199 per session. You can filter by budget when searching. ${linkHtml("/find-tutor", "Find tutors by budget")}`,
  ],
  [
    /what.*homeguru|who.*homeguru|about homeguru|tell me about/i,
    `HomeGuru is India's number 1 platform for live 1-on-1 online tutoring. We have 10,000+ verified tutors across 100+ subjects and have helped 30,000+ students learn better from home. ${linkHtml("/about-us", "Learn more about us")}`,
  ],
  [
    /price|cost|fee|pay|charge|how much|afford|under|budget|cheap|expensive|rs\.|rupee|\d+.*tutor|tutor.*\d+/i,
    `Sessions start from just Rs.199! Pricing depends on the subject and tutor experience. You can browse and compare tutors before booking anything. ${linkHtml("/find-tutor", "See tutor pricing")}`,
  ],
  [
    /demo|trial|free.*class|first.*class|try.*class/i,
    `Great news! Every tutor on HomeGuru offers a free demo session. No payment, no commitment. Just show up and see if it is the right fit. ${linkHtml("/find-tutor", "Book your free demo")}`,
  ],
  [
    /subject|what.*learn|what.*teach|what.*offer|which subject|math|maths|science|english|hindi|physics|chemistry|biology|history|geography|coding|music|chess|tutor for/i,
    `We cover 100+ subjects including Maths, Science, English, Coding, Music, Chess, JEE, NEET, IELTS, UPSC, and 20+ languages. If you can think of it, we probably have a tutor for it! ${linkHtml("/find-tutor", "Explore all subjects")}`,
  ],
  [
    /how.*work|how.*start|get started|process|step/i,
    `Super simple! Here is how it works:<br/><br/>1. Browse tutors and shortlist your favourites<br/>2. Book a free demo session<br/>3. Start regular 1-on-1 sessions at your pace<br/><br/>${linkHtml("/student-signup", "Create your free account")}`,
  ],
  [
    /safe|secure|verify|trust|background|legit|real/i,
    `Every tutor goes through a strict verification process including government ID check, qualification review, and a live teaching test. You are in safe hands. ${linkHtml("/about-us", "See how we verify tutors")}`,
  ],
  [
    /become.*tutor|join.*tutor|teach.*here|apply.*tutor|earn.*teach|tutor.*job/i,
    `Thousands of tutors are already earning on HomeGuru! Set your own schedule, teach from home, and grow your student base. Registration is just Rs.599 per year. ${linkHtml("/become-a-tutor", "Apply as a tutor today")}`,
  ],
  [
    /earn|salary|income|how much.*tutor|tutor.*earn|payment.*tutor/i,
    `Tutors on HomeGuru earn anywhere from Rs.300 to Rs.2000 per hour depending on subject and experience. Many tutors earn a full-time income here! ${linkHtml("/become-a-tutor", "Start teaching today")}`,
  ],
  [
    /find.*tutor|search.*tutor|looking.*tutor|need.*tutor|best.*tutor/i,
    `Finding the right tutor is easy! Search by subject, city, language, rating, and budget. With 10,000+ verified tutors, you will find your perfect match. ${linkHtml("/find-tutor", "Find your tutor now")}`,
  ],
  [
    /online|offline|home.*tutor|in.*person|physical.*class/i,
    "HomeGuru specialises in live 1-on-1 online sessions via video call. Learn from the comfort of your home, anytime, from anywhere in India.",
  ],
  [
    /cbse|icse|ib|igcse|board|state board|syllabus/i,
    `We support all major boards including CBSE, ICSE, IB, IGCSE, and all state boards. Just tell us your board and we will match you with the right tutor. ${linkHtml("/find-tutor", "Search by board")}`,
  ],
  [
    /jee|neet|upsc|clat|cat|gate|sat|ielts|toefl|gre|gmat|nda|ssc|exam.*prep|competitive/i,
    `We have specialist tutors for JEE, NEET, UPSC, CLAT, CAT, GATE, SAT, IELTS, TOEFL, GRE, GMAT and more. Crack your exam with the right guidance! ${linkHtml("/find-tutor", "Browse exam prep tutors")}`,
  ],
  [
    /schedule|timing|time|flexible|weekend|morning|evening|availability/i,
    "Tutors are available 7 days a week including mornings, evenings, and weekends. You pick the time that works best for you.",
  ],
  [
    /duration|long.*session|how.*long|minutes|hour.*session/i,
    "Most sessions are 45 minutes to 1 hour long. You can discuss the duration directly with your tutor when booking.",
  ],
  [
    /age|grade|class|kid|child|adult|school|college|university/i,
    "HomeGuru is for everyone! From Class 1 kids to college students and working adults looking to upskill or crack competitive exams.",
  ],
  [
    /language|hindi|english.*medium|tamil|telugu|marathi|gujarati|teach.*language/i,
    `We offer tutoring in 20+ languages including Hindi, Tamil, Telugu, Marathi, French, German, Spanish, and Japanese. ${linkHtml("/find-tutor", "Find language tutors")}`,
  ],
  [
    /how many tutor|total tutor|how many student/i,
    "We have 10,000+ verified tutors, 30,000+ happy students, and over 3 lakh teaching hours completed. The community keeps growing every day!",
  ],
  [
    /rating|review|google|trustworthy|feedback|score/i,
    `HomeGuru is rated 4.9 stars on Google with 1,200+ verified reviews. ${linkHtml("https://maps.app.goo.gl/5CL2xmRbKaGU1Uyy5", "Read real reviews")}`,
  ],
  [
    /payment|razorpay|upi|card|bank|gpay|paytm|how.*pay/i,
    "We accept all major payment methods including UPI, credit/debit cards, net banking, GPay, and Paytm. All payments are secured by Razorpay.",
  ],
  [
    /refund|cancel|money.*back|cancellation/i,
    `We have a transparent refund policy. If you are not satisfied after a demo or paid session, you can request a refund. ${linkHtml("/refund-policy", "View our refund policy")}`,
  ],
  [
    /privacy|data|personal.*info|secure.*data/i,
    `Your data is completely secure with us. We never share your personal information with third parties. ${linkHtml("/privacy-policy", "Read our privacy policy")}`,
  ],
  [
    /terms|condition|agreement|rules/i,
    `You can read all the details in our terms of use. ${linkHtml("/terms-of-use", "Read terms of use")}`,
  ],
  [
    /contact|support|help|email|phone|call|reach|whatsapp/i,
    `You can reach our support team at ${linkHtml("mailto:support@homeguruworld.com", "support@homeguruworld.com")} or call us at ${linkHtml("tel:+919001990019", "+91 90019 90019")}. We are available all days, 10am to 7pm.`,
  ],
  [
    /login|sign.*in|my account|dashboard|forgot.*password/i,
    `You can sign in to your dashboard here. ${linkHtml("/student-signup", "Go to dashboard")}`,
  ],
  [
    /sign.*up|register|create.*account|new.*account/i,
    `Joining is free and takes less than a minute! ${linkHtml("/student-signup", "Sign up as a student")} or ${linkHtml("/become-a-tutor", "join as a tutor")}.`,
  ],
  [
    /app|mobile|android|ios|play.*store|app.*store|download/i,
    "HomeGuru has a mobile app for both students and tutors. Just search for HomeGuru on the Play Store or App Store and download it for free.",
  ],
  [
    /reward|refer|referral|cashback|bonus/i,
    `Refer your friends and earn credits you can use for sessions! ${linkHtml("/rewards", "Check the rewards program")}`,
  ],
  [
    /blog|article|tip|resource|read|study.*tip/i,
    `Our blog has some really useful study tips, tutor stories, and education insights. ${linkHtml("/blogs", "Check out the blog")}`,
  ],
  [
    /career|job|hiring|work.*homeguru|join.*team/i,
    `We are always looking for talented people to join the HomeGuru team! ${linkHtml("/careers", "View open positions")}`,
  ],
  [
    /./,
    `Our support team would be the best people to help you with this! Reach them at ${linkHtml("mailto:support@homeguruworld.com", "support@homeguruworld.com")} or call ${linkHtml("tel:+919001990019", "+91 90019 90019")} — all days, 10am to 7pm.`,
  ],
];

const TUTOR_PATTERN =
  /become.*tutor|join.*tutor|teach.*here|apply.*tutor|earn.*teach|tutor.*job|earn|salary|income|tutor.*earn/i;

function getReply(text: string) {
  for (const [pattern, reply] of RESPONSES) {
    if (pattern.test(text)) return reply;
  }
  return RESPONSES[RESPONSES.length - 1][1];
}

function submitLead(name: string, phone: string, userType: "Tutor" | "Student") {
  try {
    fetch(
      "https://homeguru-lead-webhooks.varun-yadav.workers.dev/api/crm/webhooks/leads?source=website",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          source: "guru-ai-chat",
          type: userType === "Tutor" ? "Tutor Form" : "Student Form",
          autoAssign: true,
        }),
      }
    );
  } catch {
    // ignore network failure
  }
}

const SUGGESTIONS = [
  "How do I find a tutor?",
  "What subjects do you offer?",
  "How much does it cost?",
  "Can I get a free demo?",
  "How do I become a tutor?",
  "How do I contact support?",
];

interface ChatMsg {
  role: "user" | "bot";
  text: string;
}

export default function GuruAiChat() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const [supportOpen, setSupportOpen] = useState(false);
  const [supportName, setSupportName] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [supportSubmitted, setSupportSubmitted] = useState(false);
  const supportRef = useRef<HTMLDivElement>(null);

  const [credsSubmitted, setCredsSubmitted] = useState(false);
  const [needsCreds, setNeedsCreds] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const firstPromptRef = useRef("");

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (supportRef.current && !supportRef.current.contains(e.target as Node)) {
        setSupportOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 350);
      return () => clearTimeout(t);
    }
  }, [open]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 280);
  };

  const pushBotMessage = (text: string, delay = 800) => {
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text }]);
      setTyping(false);
    }, delay + Math.random() * 400);
  };

  const sendMessage = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || needsCreds) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");

    if (!credsSubmitted) {
      firstPromptRef.current = trimmed;
      pushBotMessage(getReply(trimmed));
      setTimeout(() => setNeedsCreds(true), 1600);
      return;
    }

    pushBotMessage(getReply(trimmed));
  };

  const handleSupportSubmit = () => {
    if (!supportName.trim() || !supportPhone.trim()) return;
    fetch(
      "https://homeguru-lead-webhooks.varun-yadav.workers.dev/api/crm/webhooks/leads?source=website",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: supportName.trim(),
          phone: supportPhone.trim(),
          source: "support-callback",
          type: "Student Form",
          autoAssign: true,
        }),
      }
    ).catch(() => {});

    setSupportSubmitted(true);
    setTimeout(() => {
      setSupportOpen(false);
      setSupportSubmitted(false);
      setSupportName("");
      setSupportPhone("");
    }, 2200);
  };

  const handleCredsSubmit = () => {
    if (!leadName.trim() || !leadPhone.trim()) return;
    const role = TUTOR_PATTERN.test(firstPromptRef.current) ? "Tutor" : "Student";
    submitLead(leadName.trim(), leadPhone.trim(), role);
    setCredsSubmitted(true);
    setNeedsCreds(false);
    pushBotMessage(`Thanks ${leadName.trim()}! Our team will reach out shortly.`);
    setTimeout(
      () =>
        pushBotMessage(
          "Meanwhile, feel free to ask me anything — tutors, subjects, pricing, demos, and more!"
        ),
      1400
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const hasText = input.trim().length > 0;

  return (
    <>
      <style>{`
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
        .gc-fab-label { font-family: ${FONT_MATTER}; font-size: 13px; font-weight: 500; color: #231c26; white-space: nowrap; }
        .gc-fab-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #34A853; flex-shrink: 0;
        }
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
        .gc-hdr {
          padding: 14px 16px 12px;
          display: flex; align-items: center; justify-content: space-between;
          border-bottom: 1px solid #e4e1dd; flex-shrink: 0;
          background: #fff;
        }
        .gc-body {
          flex: 1; overflow-y: auto;
          padding: 0; display: flex; flex-direction: column;
          background: #fff;
        }
        .gc-body::-webkit-scrollbar { width: 0; }
        .gc-welcome {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 32px 24px 24px;
          animation: gcFadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both;
        }
        .gc-msgs { padding: 20px 16px; display: flex; flex-direction: column; gap: 16px; }
        .gc-msg-row { display: flex; gap: 10px; align-items: flex-start; animation: gcFadeUp 0.3s cubic-bezier(0.16,1,0.3,1) both; }
        .gc-msg-row.user { flex-direction: row-reverse; }
        .gc-sugg {
          padding: 4px 0 16px; display: flex; flex-wrap: wrap; gap: 8px;
          justify-content: center;
        }
        .gc-sugg-btn {
          font-family: ${FONT_MATTER}; font-size: 12px; font-weight: 400;
          color: #444; background: #fff;
          border: 1px solid #e0e0e0; border-radius: 999px;
          padding: 7px 14px; cursor: pointer;
          transition: border-color 0.15s, background 0.15s;
          white-space: nowrap;
        }
        .gc-sugg-btn:hover { border-color: #bbb; background: #ffffff; }
        .gc-input-wrap {
          padding: 10px 14px 14px; flex-shrink: 0;
          border-top: 1px solid #e4e1dd; background: #fff;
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
          font-family: ${FONT_MATTER}; font-size: 13.5px; color: #231c26;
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
        .gc-dot { width: 6px; height: 6px; border-radius: 50%; background: #ccc; display: inline-block; }
        .gc-dot:nth-child(1) { animation: gcDot 1.2s ease-in-out infinite 0s; }
        .gc-dot:nth-child(2) { animation: gcDot 1.2s ease-in-out infinite 0.2s; }
        .gc-dot:nth-child(3) { animation: gcDot 1.2s ease-in-out infinite 0.4s; }
        .gc-close {
          width: 32px; height: 32px; border-radius: 50%; border: none;
          background: transparent; cursor: pointer; color: #999;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.15s, color 0.15s;
        }
        .gc-close:hover { background: #f5f5f5; color: #444; }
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
      `}</style>

      <div ref={supportRef}>
        <button
          className="gc-support-fab"
          onClick={() => setSupportOpen((prev) => !prev)}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1d1d1f"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0.7, flexShrink: 0 }}
          >
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
          </svg>
          <span
            style={{
              fontFamily: FONT_MATTER,
              fontSize: 13,
              fontWeight: 500,
              color: "#1d1d1f",
              whiteSpace: "nowrap",
            }}
          >
            Having trouble?
          </span>
        </button>

        {supportOpen && (
          <div className="gc-support-popup">
            {supportSubmitted ? (
              <div
                style={{
                  padding: "24px 16px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 256 256" fill="#22c55e">
                  <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
                </svg>
                <p
                  style={{
                    fontFamily: FONT_MATTER,
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#1d1d1f",
                    margin: 0,
                    letterSpacing: "-0.01em",
                  }}
                >
                  We&apos;ll call you back!
                </p>
                <p
                  style={{
                    fontFamily: FONT_MATTER,
                    fontSize: 12,
                    color: "#86868b",
                    margin: 0,
                  }}
                >
                  Our team will reach out shortly.
                </p>
              </div>
            ) : (
              <div
                style={{
                  padding: "14px 14px 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <p
                  style={{
                    fontFamily: FONT_MATTER,
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#1d1d1f",
                    margin: "0 0 2px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Need help?
                </p>
                <p
                  style={{
                    fontFamily: FONT_MATTER,
                    fontSize: 12,
                    color: "#86868b",
                    margin: "0 0 4px",
                    lineHeight: 1.5,
                  }}
                >
                  Call us directly or fill the form and we&apos;ll call you back.
                </p>
                <a
                  href="tel:+919001990019"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: "1px solid rgba(0,0,0,0.12)",
                    textDecoration: "none",
                    transition: "background 0.12s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1d1d1f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ opacity: 0.7, flexShrink: 0 }}
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <span
                    style={{
                      fontFamily: FONT_MATTER,
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#1d1d1f",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    +91 90019 90019
                  </span>
                </a>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.07)" }} />
                  <span style={{ fontFamily: FONT_MATTER, fontSize: 11, color: "#bbb" }}>or</span>
                  <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.07)" }} />
                </div>
                <input
                  type="text"
                  placeholder="Full name"
                  className="gc-support-input"
                  value={supportName}
                  onChange={(e) => setSupportName(e.target.value)}
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="gc-support-input"
                  value={supportPhone}
                  onChange={(e) => setSupportPhone(e.target.value)}
                />
                <button
                  onClick={handleSupportSubmit}
                  style={{
                    width: "100%",
                    fontFamily: FONT_MATTER,
                    fontSize: 13,
                    fontWeight: 500,
                    padding: "9px",
                    borderRadius: 8,
                    background: "#1d1d1f",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    letterSpacing: "-0.01em",
                    transition: "opacity 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Request a callback
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {!open && (
        <button className="gc-fab" onClick={() => setOpen(true)} aria-label="Open Guru AI">
          <img loading="lazy" decoding="async" src="/guruai.webp" alt="Guru AI" />
          <span className="gc-fab-label">Guru AI</span>
          <span className="gc-fab-dot" />
        </button>
      )}

      {open && (
        <div className={`gc-panel${closing ? " gc-out" : ""}`}>
          <div className="gc-hdr">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img loading="lazy" decoding="async"
                src="/guruai.webp"
                alt=""
                style={{ width: 28, height: 28, objectFit: "contain" }}
              />
              <div>
                <p
                  style={{
                    fontFamily: FONT_SEASON,
                    fontSize: 15,
                    fontWeight: 400,
                    color: "#231c26",
                    margin: 0,
                    letterSpacing: "-0.01em",
                  }}
                >
                  Guru AI
                </p>
                <p style={{ fontFamily: FONT_MATTER, fontSize: 11, color: "#8c8591", margin: 0 }}>
                  by HomeGuru
                </p>
              </div>
            </div>
            <button className="gc-close" onClick={handleClose} aria-label="Close Guru AI">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div ref={bodyRef} className="gc-body">
            {messages.length === 0 && !typing && (
              <div className="gc-welcome">
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 18,
                    background: "#f8f8f8",
                    border: "1px solid #e4e1dd",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                  }}
                >
                  <img loading="lazy" decoding="async"
                    src="/guruai.webp"
                    alt=""
                    style={{ width: 32, height: 32, objectFit: "contain" }}
                  />
                </div>
                <p
                  style={{
                    fontFamily: FONT_SEASON,
                    fontSize: 22,
                    fontWeight: 400,
                    color: "#231c26",
                    margin: "0 0 8px",
                    letterSpacing: "-0.02em",
                    textAlign: "center",
                  }}
                >
                  Hi, I&apos;m <span style={{ color: "#231c26" }}>Guru AI</span>
                </p>
                <p
                  style={{
                    fontFamily: FONT_MATTER,
                    fontSize: 13,
                    color: "#999",
                    margin: "0 0 28px",
                    textAlign: "center",
                    lineHeight: 1.6,
                    maxWidth: 260,
                  }}
                >
                  Your HomeGuru assistant. Ask me anything.
                </p>
                <div className="gc-sugg">
                  {SUGGESTIONS.map((q) => (
                    <button key={q} className="gc-sugg-btn" onClick={() => sendMessage(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.length > 0 && (
              <div className="gc-msgs">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`gc-msg-row${msg.role === "user" ? " user" : ""}`}
                  >
                    {msg.role === "bot" && (
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 8,
                          background: "#f8f8f8",
                          border: "1px solid #e4e1dd",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      >
                        <img loading="lazy" decoding="async"
                          src="/guruai.webp"
                          alt=""
                          style={{ width: 16, height: 16, objectFit: "contain" }}
                        />
                      </div>
                    )}
                    <div
                      style={{
                        maxWidth: "78%",
                        padding: "10px 14px",
                        borderRadius:
                          msg.role === "user" ? "18px 4px 18px 18px" : "4px 18px 18px 18px",
                        background: msg.role === "user" ? "#f8f8f8" : "#fff",
                        border: "1px solid #e4e1dd",
                        fontFamily: FONT_MATTER,
                        fontSize: 13.5,
                        color: "#231c26",
                        lineHeight: 1.65,
                      }}
                    >
                      {msg.role === "user" ? (
                        msg.text
                      ) : (
                        <span dangerouslySetInnerHTML={{ __html: msg.text }} />
                      )}
                    </div>
                  </div>
                ))}

                {typing && (
                  <div className="gc-msg-row">
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        background: "#f8f8f8",
                        border: "1px solid #e4e1dd",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      <img loading="lazy" decoding="async"
                        src="/guruai.webp"
                        alt=""
                        style={{ width: 16, height: 16, objectFit: "contain" }}
                      />
                    </div>
                    <div
                      style={{
                        padding: "12px 16px",
                        borderRadius: "4px 18px 18px 18px",
                        background: "#fff",
                        border: "1px solid #e4e1dd",
                        display: "flex",
                        gap: 5,
                        alignItems: "center",
                      }}
                    >
                      <span className="gc-dot" />
                      <span className="gc-dot" />
                      <span className="gc-dot" />
                    </div>
                  </div>
                )}

                {needsCreds && (
                  <div className="gc-creds-card">
                    <p
                      style={{
                        fontFamily: FONT_MATTER,
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#1d1d1f",
                        margin: 0,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      Just one step!
                    </p>
                    <p
                      style={{
                        fontFamily: FONT_MATTER,
                        fontSize: 12,
                        color: "#86868b",
                        margin: 0,
                        lineHeight: 1.5,
                      }}
                    >
                      Share your details so we can follow up with you.
                    </p>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="gc-creds-input"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                    />
                    <input
                      type="tel"
                      placeholder="Phone number"
                      className="gc-creds-input"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                    />
                    <button
                      onClick={handleCredsSubmit}
                      style={{
                        width: "100%",
                        fontFamily: FONT_MATTER,
                        fontSize: 13,
                        fontWeight: 500,
                        padding: "9px",
                        borderRadius: 8,
                        background: "#1d1d1f",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        letterSpacing: "-0.01em",
                        transition: "opacity 0.15s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                    >
                      Continue
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="gc-input-wrap">
            <div className="gc-input-inner">
              <textarea
                ref={inputRef}
                className="gc-textarea"
                value={input}
                rows={1}
                disabled={needsCreds}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px";
                }}
                onKeyDown={handleKeyDown}
                placeholder={needsCreds ? "Fill in your details above…" : "Ask Guru AI..."}
              />
              <button
                className="gc-send"
                onClick={() => sendMessage(input)}
                disabled={!hasText || needsCreds}
                style={{ background: hasText && !needsCreds ? "#231c26" : "transparent" }}
                aria-label="Send message"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={hasText ? "#fff" : "#ccc"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </button>
            </div>
            <p
              style={{
                fontFamily: FONT_MATTER,
                fontSize: 10,
                color: "#ccc",
                textAlign: "center",
                margin: "8px 0 0",
              }}
            >
              Guru AI · HomeGuru
            </p>
          </div>
        </div>
      )}
    </>
  );
}
