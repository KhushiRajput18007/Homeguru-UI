"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getSubjectIconSvg(name: string): string {
  const n = name.toLowerCase();
  const s = 'width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  if (n.includes("math")) {
    return `<svg ${s}><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2M14 11h2M8 15h2M14 15h2"/></svg>`;
  }
  if (n.includes("phys")) {
    return `<svg ${s}><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-30 12 12)"/></svg>`;
  }
  if (n.includes("chem")) {
    return `<svg ${s}><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 14h9"/></svg>`;
  }
  if (n.includes("bio") || n.includes("scien")) {
    return `<svg ${s}><path d="M6 3v12a6 6 0 0 0 12 0V3"/><path d="M6 8h12M6 13h12"/></svg>`;
  }
  if (n.includes("eng") || n.includes("hindi") || n.includes("french") || n.includes("sanskrit")) {
    return `<svg ${s}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
  }
  if (n.includes("comp") || n.includes("cod")) {
    return `<svg ${s}><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>`;
  }
  if (n.includes("econ") || n.includes("acc") || n.includes("bus")) {
    return `<svg ${s}><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>`;
  }
  return `<svg ${s}><path d="M12 3 2 9l10 6 10-6-10-6z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>`;
}

function getCityGraphicSvg(city: string): string {
  const c = city.toLowerCase();
  let accent = "#d9911e";
  if (c.includes("delhi")) accent = "#b45309";
  else if (c.includes("mumbai")) accent = "#0369a1";
  else if (c.includes("bangalore") || c.includes("bengaluru")) accent = "#0f766e";
  else if (c.includes("hyderabad")) accent = "#7c3aed";
  else if (c.includes("chennai")) accent = "#be123c";
  else if (c.includes("kolkata")) accent = "#1d4ed8";

  return `
    <div style="width:100%;height:56px;border-radius:8px;background:linear-gradient(135deg,#fafaf9 0%,#f3f2ef 100%);border:1px solid rgba(17,17,17,0.06);display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px;overflow:hidden;">
      <svg width="64" height="36" viewBox="0 0 64 36" fill="none" aria-hidden="true">
        <rect x="6" y="16" width="8" height="18" rx="1" fill="${accent}" fill-opacity="0.22"/>
        <rect x="17" y="10" width="10" height="24" rx="1" fill="#111111" fill-opacity="0.16"/>
        <path d="M30 34V14a6 6 0 0 1 12 0v20H30z" fill="${accent}" fill-opacity="0.32"/>
        <rect x="45" y="12" width="11" height="22" rx="1" fill="#111111" fill-opacity="0.18"/>
        <line x1="2" y1="34" x2="62" y2="34" stroke="#111111" stroke-opacity="0.25" stroke-width="1.2"/>
      </svg>
    </div>
  `;
}

export default function MirroredPageEnhancer({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // 1. Rewrite any internal homeguruworld.com links to local Next.js paths
    root.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href) return;
      if (
        href.startsWith("https://www.homeguruworld.com") ||
        href.startsWith("http://www.homeguruworld.com")
      ) {
        try {
          const url = new URL(href);
          a.setAttribute("href", url.pathname + url.search + url.hash);
        } catch {
          // ignore malformed URL
        }
      }
    });

    // 2. Enable SSR-disabled lead form buttons (e.g., "Book My FREE Demo" .lf-btn) & enforce 10-digit mobile
    root.querySelectorAll<HTMLButtonElement>("form button[type='submit'], .lf-btn").forEach((btn) => {
      btn.disabled = false;
      btn.removeAttribute("disabled");
      btn.style.cursor = "pointer";
      btn.style.opacity = "1";
    });
    root.querySelectorAll<HTMLInputElement>("form input").forEach((inp) => {
      const hint = `${inp.type} ${inp.name} ${inp.id} ${inp.placeholder}`.toLowerCase();
      if (hint.includes("tel") || hint.includes("mobile") || hint.includes("phone")) {
        inp.setAttribute("maxlength", "10");
        inp.setAttribute("inputmode", "numeric");
        inp.addEventListener("input", () => {
          inp.value = inp.value.replace(/\D/g, "").slice(0, 10);
        });
      }
    });

    // 3. Make Tutor Cards (.tc-card) interactive
    root.querySelectorAll<HTMLElement>(".tc-card").forEach((card) => {
      card.style.cursor = "pointer";
      const bookBtn = card.querySelector<HTMLButtonElement>(".tc-btn");
      if (bookBtn) bookBtn.style.cursor = "pointer";
    });

    // 4. Make Fee Plan cards (Beginner / Experienced / Expert) interactive
    const planKeywords = ["Beginner", "Experienced", "Expert"];
    root.querySelectorAll<HTMLElement>("p").forEach((p) => {
      const txt = p.textContent?.trim();
      if (!txt || !planKeywords.includes(txt)) return;
      const card = p.parentElement;
      if (!card || card.dataset.hgPlanBound === "1") return;
      if (!card.textContent?.includes("₹")) return;

      card.dataset.hgPlanBound = "1";
      card.style.cursor = "pointer";
      card.style.transition = "border-color 0.2s ease, box-shadow 0.2s ease";

      card.addEventListener("click", () => {
        root.querySelectorAll<HTMLElement>("[data-hg-plan-bound='1']").forEach((el) => {
          el.style.outline = "none";
          el.style.boxShadow = "";
        });
        card.style.outline = "2px solid #111111";
        card.style.boxShadow = "0 12px 28px rgba(17, 17, 17, 0.08)";

        const form = root.querySelector<HTMLFormElement>("form");
        if (form) {
          form.scrollIntoView({ behavior: "smooth", block: "center" });
          const firstInput = form.querySelector<HTMLInputElement>("input:not([type='hidden'])");
          firstInput?.focus({ preventScroll: true });
        } else {
          router.push(`/free-demo?plan=${encodeURIComponent(txt)}`);
        }
      });
    });

    // 5. Upgrade "More Subjects in ..." and "... in Other Cities" (.tp-sb-block) to grid cards
    root.querySelectorAll<HTMLElement>(".tp-sb-block").forEach((block) => {
      if (block.dataset.hgUpgraded === "1") return;
      const titleEl = block.querySelector(".tp-sb-ttl");
      const pillsWrap = block.querySelector<HTMLElement>(".tp-pills");
      if (!titleEl || !pillsWrap) return;

      const title = titleEl.textContent?.toLowerCase() || "";
      const isSubjects = title.includes("subject");
      const isCities = title.includes("cit");
      if (!isSubjects && !isCities) return;

      block.dataset.hgUpgraded = "1";
      pillsWrap.style.cssText =
        "display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:10px;margin-top:12px;";

      pillsWrap.querySelectorAll<HTMLAnchorElement>("a.tp-pill").forEach((a) => {
        const label = a.textContent?.trim() || "";
        a.style.cssText =
          "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px 10px;border-radius:10px;background:#ffffff;border:1px solid rgba(17,17,17,0.08);text-decoration:none;color:#111111;font-size:12.5px;font-weight:500;text-align:center;transition:border-color 0.2s,transform 0.2s;";
        if (isSubjects) {
          a.innerHTML = `${getSubjectIconSvg(label)}<span>${label}</span>`;
        } else {
          a.innerHTML = `${getCityGraphicSvg(label)}<span>${label}</span>`;
        }
      });
    });

    // 6. Upgrade "Choose Your City" & "Other Subjects" on /subjects/[subject]
    if (pathname?.startsWith("/subjects/")) {
      const subjectSlug = pathname.replace("/subjects/", "").split("/")[0] || "mathematics";

      const cityButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("button.city-btn"));
      if (cityButtons.length > 0 && cityButtons[0].dataset.hgUpgraded !== "1") {
        const grid = cityButtons[0].parentElement;
        if (grid) {
          grid.style.cssText =
            "display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-bottom:36px;";
        }
        cityButtons.forEach((btn) => {
          btn.dataset.hgUpgraded = "1";
          const cityName = btn.getAttribute("data-city") || btn.textContent?.trim() || "";
          btn.removeAttribute("onclick");
          btn.style.cssText =
            "display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;border-radius:10px;background:#ffffff;border:1px solid rgba(17,17,17,0.08);cursor:pointer;text-align:center;";
          btn.innerHTML = `${getCityGraphicSvg(cityName)}<span style="font-size:12.5px;font-weight:500;color:#111111;">${cityName}</span>`;
          btn.addEventListener("click", () => {
            const citySlug = slugifyName(cityName);
            router.push(`/${subjectSlug}-tutor-in-${citySlug}`);
          });
        });
      }

      // Upgrade "Other Subjects" links on /subjects/[subject]
      root.querySelectorAll<HTMLAnchorElement>("a[href^='/subjects/']").forEach((a) => {
        if (a.dataset.hgUpgraded === "1") return;
        const parent = a.parentElement;
        if (!parent) return;
        const label = a.textContent?.trim() || "";
        if (!label || label.length > 28) return;
        a.dataset.hgUpgraded = "1";
        parent.style.display = "grid";
        parent.style.gridTemplateColumns = "repeat(auto-fill, minmax(130px, 1fr))";
        parent.style.gap = "10px";
        a.style.cssText =
          "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px 10px;border-radius:10px;background:#ffffff;border:1px solid rgba(17,17,17,0.08);text-decoration:none;color:#111111;font-size:12.5px;font-weight:500;text-align:center;";
        a.innerHTML = `${getSubjectIconSvg(label)}<span>${label}</span>`;
      });
    }

    // 7. Upgrade "How It Works" & "Why Choose HomeGuru / Why Teach..." across all mirrored pages
    {
      const isTeachPage = Boolean(pathname?.startsWith("/teach-") && pathname.endsWith("-online"));
      const headings = Array.from(root.querySelectorAll<HTMLElement>("h2, h3"));

      const howHeading = headings.find((h) => {
        const t = h.textContent?.trim().toLowerCase() || "";
        return t === "how it works" || t.startsWith("how it works") || t.startsWith("how homeguru works");
      });
      if (howHeading && howHeading.parentElement && howHeading.dataset.hgUpgraded !== "1") {
        howHeading.dataset.hgUpgraded = "1";
        const container = howHeading.parentElement;
        const steps = isTeachPage
          ? [
              { n: "01", title: "Apply in 5 minutes", desc: "Create your tutor profile, list your subjects and boards, and upload your verification documents.", img: "/findtutor.png" },
              { n: "02", title: "Quick demo evaluation", desc: "Complete a short teaching demo and subject check so families know you're HomeGuru Verified.", img: "/bookdemo.png" },
              { n: "03", title: "Teach 1-on-1 live online", desc: "Connect with students directly from home using HD video, shared whiteboard, and screen share.", img: "/videocall-new.png" },
              { n: "04", title: "Get paid weekly, on time", desc: "Track every completed session and receive reliable weekly payouts directly to your bank account.", img: "/guruaislide.png" },
            ]
          : [
              { n: "01", title: "Find your perfect tutor in minutes", desc: "Browse 10,000+ verified tutors by subject, board, budget and city — or let us match one for you.", img: "/findtutor.png" },
              { n: "02", title: "Schedule a free demo, no commitment", desc: "Meet your tutor before you commit. Your first session is always free, with no credit card required.", img: "/bookdemo.png" },
              { n: "03", title: "Private live classes, zero distractions", desc: "Every session is just you and your tutor — HD video calls, shared whiteboard, and screen sharing.", img: "/videocall-new.png" },
              { n: "04", title: "Practise, revise and keep score", desc: "Guru AI predicts exam patterns, sets adaptive practice, and keeps progress visible to you and your parents.", img: "/guruaislide.png" },
            ];
        const flowHeadline = isTeachPage ? "From application to first class." : "From first search to first A+.";
        const flowCtaHref = isTeachPage ? "/become-a-tutor" : "/find-tutor";
        const flowCtaLabel = isTeachPage ? "Apply to Teach" : "Find a Tutor";

        container.innerHTML = `
          <div style="width:100vw;max-width:1320px;margin-left:50%;transform:translateX(-50%);padding:clamp(48px,7vw,88px) clamp(20px,4.5vw,64px);border-top:1px solid rgba(17,17,17,0.08);border-bottom:1px solid rgba(17,17,17,0.08);box-sizing:border-box;">
            <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;padding-bottom:28px;margin-bottom:32px;border-bottom:1px solid rgba(17,17,17,0.08);">
              <div>
                <p style="margin:0 0 10px;font-size:11px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;color:#555;">How it works</p>
                <h2 style="margin:0;font-weight:400;font-size:clamp(2rem,3.8vw,3rem);line-height:1.08;letter-spacing:-0.035em;color:#111111;">${flowHeadline}</h2>
              </div>
              <a href="${flowCtaHref}" style="display:inline-flex;align-items:center;padding:12px 24px;border-radius:6px;background:#111111;color:#ffffff;font-size:14px;font-weight:500;text-decoration:none;">${flowCtaLabel}</a>
            </div>
            <div class="hg-teach-flow-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:clamp(28px,5vw,64px);align-items:start;">
              <div style="position:sticky;top:88px;background:#f4f4f3;border:1px solid rgba(17,17,17,0.08);border-radius:4px;padding:clamp(32px,5vw,64px) clamp(20px,3vw,44px);display:flex;align-items:center;justify-content:center;">
                <div style="width:100%;aspect-ratio:16/10;border-radius:8px;overflow:hidden;background:#ffffff;border:1px solid rgba(17,17,17,0.09);box-shadow:0 18px 44px rgba(17,17,17,0.07);">
                  <img id="hg-teach-flow-img" src="/findtutor.png" alt="How HomeGuru teaching works" style="width:100%;height:100%;object-fit:cover;display:block;transition:opacity 0.25s ease;" />
                </div>
              </div>
              <div style="display:flex;flex-direction:column;">
                ${steps
                  .map(
                    (s, i) => `
                  <div class="hg-teach-step" data-img="${s.img}" style="cursor:pointer;padding:clamp(28px,4vw,48px) 0;${i < steps.length - 1 ? "border-bottom:1px solid rgba(17,17,17,0.08);" : ""}opacity:${i === 0 ? "1" : "0.48"};transition:opacity 0.3s ease;">
                    <p style="margin:0 0 12px;font-family:ui-monospace,monospace;font-size:13px;letter-spacing:0.08em;color:#111111;">[ ${s.n} ]</p>
                    <h3 style="margin:0 0 12px;font-weight:400;font-size:clamp(1.5rem,2.5vw,2.15rem);letter-spacing:-0.03em;line-height:1.12;color:#111111;">${s.title}</h3>
                    <p style="margin:0;font-size:15px;line-height:1.6;color:#6b6b6b;max-width:42ch;">${s.desc}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        `;

        // Ensure no ancestor clips sticky positioning
        let anc: HTMLElement | null = container;
        while (anc && anc !== root) {
          anc.style.overflow = "visible";
          anc = anc.parentElement;
        }

        const imgEl = container.querySelector<HTMLImageElement>("#hg-teach-flow-img");
        const stepEls = Array.from(container.querySelectorAll<HTMLElement>(".hg-teach-step"));
        const activateStep = (targetStep: HTMLElement) => {
          const src = targetStep.getAttribute("data-img");
          if (imgEl && src && !imgEl.src.endsWith(src)) {
            imgEl.src = src;
          }
          stepEls.forEach((el) => (el.style.opacity = el === targetStep ? "1" : "0.48"));
        };

        stepEls.forEach((stepEl) => {
          stepEl.addEventListener("click", () => activateStep(stepEl));
        });

        let flowRaf = 0;
        const syncFlowOnScroll = () => {
          flowRaf = 0;
          const centerY = window.innerHeight * 0.44;
          let closest: HTMLElement | null = null;
          let minDist = Infinity;
          stepEls.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const d = Math.abs(rect.top + rect.height * 0.5 - centerY);
            if (d < minDist) {
              minDist = d;
              closest = el;
            }
          });
          if (closest) activateStep(closest);
        };
        const onFlowScroll = () => {
          if (!flowRaf) flowRaf = requestAnimationFrame(syncFlowOnScroll);
        };
        window.addEventListener("scroll", onFlowScroll, { passive: true });
      }

      const whyHeading = headings.find((h) => {
        const t = h.textContent?.trim().toLowerCase() || "";
        return t.startsWith("why teach") || t.startsWith("why choose homeguru");
      });
      if (whyHeading && whyHeading.parentElement && whyHeading.dataset.hgUpgraded !== "1") {
        whyHeading.dataset.hgUpgraded = "1";
        const container = whyHeading.parentElement;
        const headingTitle = whyHeading.textContent?.trim() || "Why Choose HomeGuru";
        const rows = isTeachPage
          ? [
              { feat: "1-on-1 Teaching Focus", hg: "✓", p: "✓", v: "✕", u: "✕", o: "✕" },
              { feat: "Set Your Own Hourly Rate", hg: "✓", p: "✓", v: "✕", u: "✕", o: "✓" },
              { feat: "Weekly On-Time Payouts", hg: "✓", p: "Varies", v: "Monthly", u: "Monthly", o: "Manual" },
              { feat: "Built-in Whiteboard & Guru AI", hg: "✓", p: "Basic", v: "✓", u: "Basic", o: "✕" },
              { feat: "Zero Batch Noise", hg: "✓", p: "✓", v: "✕", u: "✕", o: "✕" },
              { feat: "Pan-India & Global Students", hg: "✓", p: "✓", v: "India", u: "India", o: "Local only" },
              { feat: "Dedicated Tutor Support", hg: "✓", p: "Email", v: "Ticket", u: "Ticket", o: "✕" },
            ]
          : [
              { feat: "1-on-1 Personalised Attention", hg: "✓", p: "✓", v: "Batch", u: "Batch", o: "Batch" },
              { feat: "Verified & Background-Checked Tutors", hg: "✓", p: "Self-listed", v: "✓", u: "✓", o: "Varies" },
              { feat: "Free 30–45 Min Demo Class", hg: "✓", p: "Paid trial", v: "Limited", u: "✕", o: "✕" },
              { feat: "Built-in Whiteboard & Guru AI", hg: "✓", p: "Basic", v: "✓", u: "Basic", o: "✕" },
              { feat: "Flexible Scheduling & Rescheduling", hg: "✓", p: "✓", v: "Fixed batch", u: "Fixed batch", o: "Fixed" },
              { feat: "Weekly Parent Progress Updates", hg: "✓", p: "✕", v: "Basic", u: "✕", o: "✕" },
              { feat: "Affordable Hourly Plans (₹150+)", hg: "✓", p: "₹800+", v: "Annual pack", u: "Annual pack", o: "Monthly" },
            ];

        const cellBadge = (val: string, isHg = false) => {
          if (val === "✓") {
            return `<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:999px;background:${isHg ? "#16a34a" : "#e5e7eb"};color:${isHg ? "#ffffff" : "#111111"};font-size:12px;font-weight:700;">✓</span>`;
          }
          if (val === "✕") {
            return `<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:999px;background:#f4f4f5;color:#9ca3af;font-size:11px;font-weight:700;">✕</span>`;
          }
          return `<span style="font-size:12.5px;color:#52525b;font-weight:500;">${val}</span>`;
        };

        container.innerHTML = `
          <div style="width:100vw;max-width:1320px;margin-left:50%;transform:translateX(-50%);padding:clamp(48px,7vw,88px) clamp(20px,4.5vw,64px);box-sizing:border-box;">
            <p style="margin:0 0 10px;font-size:11px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;color:#555;">Side-by-Side Comparison</p>
            <h2 style="margin:0 0 28px;font-weight:400;font-size:clamp(1.85rem,3.6vw,2.75rem);line-height:1.08;letter-spacing:-0.035em;color:#111111;">${headingTitle}</h2>
            <div style="border:1px solid rgba(17,17,17,0.1);border-radius:14px;overflow-x:auto;background:#ffffff;box-shadow:0 12px 36px rgba(17,17,17,0.05);">
              <table class="hg-comparison-table" style="width:100%;display:table;border-collapse:collapse;min-width:760px;text-align:center;">
                <thead>
                  <tr style="background:#111111;color:#ffffff;font-size:14.5px;font-weight:600;">
                    <th style="text-align:left;padding:22px 24px;width:28%;">Platform Feature</th>
                    <th style="padding:22px 20px;background:#d9911e;color:#ffffff;width:14.4%;">HomeGuru</th>
                    <th style="padding:22px 18px;width:14.4%;">Preply</th>
                    <th style="padding:22px 18px;width:14.4%;">Vedantu</th>
                    <th style="padding:22px 18px;width:14.4%;">Unacademy</th>
                    <th style="padding:22px 18px;width:14.4%;">Offline Coaching</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (r, idx) => `
                    <tr style="border-top:1px solid rgba(17,17,17,0.07);background:${idx % 2 === 1 ? "#fafaf9" : "#ffffff"};">
                      <td style="text-align:left;padding:20px 24px;font-size:15px;font-weight:500;color:#111111;">${r.feat}</td>
                      <td style="padding:20px;background:rgba(217,145,30,0.09);">${cellBadge(r.hg, true)}</td>
                      <td style="padding:20px 18px;">${cellBadge(r.p)}</td>
                      <td style="padding:20px 18px;">${cellBadge(r.v)}</td>
                      <td style="padding:20px 18px;">${cellBadge(r.u)}</td>
                      <td style="padding:20px 18px;">${cellBadge(r.o)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }
    }

    // 8. Upgrade any "Frequently Asked Questions" section to match landing-page FaqSection.tsx
    const faqHeadings = Array.from(root.querySelectorAll<HTMLElement>("h1, h2, h3, p"));
    faqHeadings.forEach((h) => {
      const txt = h.textContent?.trim().toLowerCase() || "";
      if (
        !txt.includes("frequently asked questions") &&
        txt !== "faqs" &&
        txt !== "faq"
      ) {
        return;
      }
      const container = h.closest("section") || h.parentElement;
      if (!container || container.dataset.hgFaqUpgraded === "1") return;

      const items: { q: string; a: string }[] = [];

      // Case A: <details><summary>...</summary><p>...</p></details>
      const detailsEls = Array.from(container.querySelectorAll<HTMLDetailsElement>("details"));
      if (detailsEls.length > 0) {
        detailsEls.forEach((d) => {
          const sum = d.querySelector("summary")?.textContent?.trim() || "";
          const clone = d.cloneNode(true) as HTMLElement;
          clone.querySelector("summary")?.remove();
          const ans = clone.textContent?.trim() || "";
          if (sum && ans) items.push({ q: sum, a: ans });
        });
      }

      // Case B: button[aria-expanded] or .faq-item
      if (items.length === 0) {
        const btns = Array.from(container.querySelectorAll<HTMLButtonElement>("button"));
        btns.forEach((b) => {
          const q = b.textContent?.trim() || "";
          const controlsId = b.getAttribute("aria-controls");
          const panel = controlsId ? document.getElementById(controlsId) : b.nextElementSibling;
          const a = panel?.textContent?.trim() || "";
          if (q && a) items.push({ q, a });
        });
      }

      if (items.length === 0) return;

      container.dataset.hgFaqUpgraded = "1";
      // Ensure sticky works inside ancestors
      let anc: HTMLElement | null = container;
      while (anc && anc !== root) {
        anc.style.overflow = "visible";
        anc = anc.parentElement;
      }

      container.innerHTML = `
        <div style="background:var(--pl-paper,#ffffff);padding:clamp(56px,7vw,96px) clamp(20px,4vw,32px);max-width:1160px;margin-inline:auto;">
          <div class="hg-faq-grid" style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(28px,4vw,56px);align-items:start;">
            <div class="hg-faq-left" style="grid-column:span 5 / span 5;position:sticky;top:112px;">
              <p style="margin:0 0 18px;font-size:0.75rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:var(--pl-ink-faint,#8c8591);">FAQ</p>
              <h2 style="margin:0;font-family:'Season Mix',Georgia,serif;font-weight:400;letter-spacing:-0.03em;line-height:1.05;color:var(--pl-ink,#231c26);font-size:clamp(1.75rem,3.1vw,2.65rem);">Questions we hear often.</h2>
              <p style="margin:18px 0 0;font-size:1rem;color:var(--pl-ink-soft,#5d5562);line-height:1.7;">
                Something else on your mind?
                <a href="mailto:support@homeguruworld.com" class="pl-btn-link" style="color:var(--pl-ink,#231c26);border-bottom:1.5px solid var(--pl-line,#e4e1dd);text-decoration:none;padding-bottom:2px;font-weight:500;">Talk to us</a>
              </p>
            </div>
            <div class="hg-faq-right" style="grid-column:span 7 / span 7;">
              ${items
                .map((item, idx) => {
                  const isFirst = idx === 0;
                  const isLast = idx === items.length - 1;
                  return `
                    <div class="hg-faq-row" style="border-top:1px solid var(--pl-line,#e4e1dd);${isLast ? "border-bottom:1px solid var(--pl-line,#e4e1dd);" : ""}">
                      <button type="button" class="hg-faq-btn" aria-expanded="${isFirst ? "true" : "false"}" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:22px 0;background:none;border:none;cursor:pointer;text-align:left;font-family:inherit;">
                        <span style="font-family:'Season Mix',Georgia,serif;font-size:clamp(1.05rem,1.6vw,1.25rem);letter-spacing:-0.01em;line-height:1.35;color:var(--pl-ink,#231c26);">${item.q}</span>
                        <span class="hg-faq-plus" aria-hidden="true" style="flex:0 0 auto;width:34px;height:34px;border-radius:999px;border:1px solid var(--pl-line,#e4e1dd);background:var(--pl-paper,#ffffff);display:grid;place-items:center;transition:transform 0.3s ease;transform:${isFirst ? "rotate(45deg)" : "rotate(0deg)"};">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5v11M1.5 7h11" stroke="var(--pl-ink,#231c26)" stroke-width="1.6" stroke-linecap="round"/></svg>
                        </span>
                      </button>
                      <div class="hg-faq-panel" style="overflow:hidden;max-height:${isFirst ? "360px" : "0px"};opacity:${isFirst ? "1" : "0"};transition:max-height 0.35s ease,opacity 0.3s ease;">
                        <p style="margin:0;padding:0 clamp(16px,4vw,52px) 22px 0;font-size:0.9375rem;color:var(--pl-ink-soft,#5d5562);line-height:1.7;">${item.a}</p>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          <style>
            @media (max-width: 767px) {
              .hg-faq-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
              .hg-faq-left, .hg-faq-right { grid-column: span 1 / span 1 !important; position: static !important; }
            }
          </style>
        </div>
      `;

      const rowBtns = Array.from(container.querySelectorAll<HTMLButtonElement>(".hg-faq-btn"));
      rowBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const isOpen = btn.getAttribute("aria-expanded") === "true";
          rowBtns.forEach((other) => {
            const otherPanel = other.nextElementSibling as HTMLElement | null;
            const otherPlus = other.querySelector<HTMLElement>(".hg-faq-plus");
            other.setAttribute("aria-expanded", "false");
            if (otherPanel) {
              otherPanel.style.maxHeight = "0px";
              otherPanel.style.opacity = "0";
            }
            if (otherPlus) otherPlus.style.transform = "rotate(0deg)";
          });
          if (!isOpen) {
            const panel = btn.nextElementSibling as HTMLElement | null;
            const plus = btn.querySelector<HTMLElement>(".hg-faq-plus");
            btn.setAttribute("aria-expanded", "true");
            if (panel) {
              panel.style.maxHeight = "360px";
              panel.style.opacity = "1";
            }
            if (plus) plus.style.transform = "rotate(45deg)";
          }
        });
      });
    });

    // 8b. Upgrade any Reviews / Testimonials / Video Stories section to match landing-page TestimonialSection
    const reviewHeadings = Array.from(root.querySelectorAll<HTMLElement>("h2, h3"));
    reviewHeadings.forEach((h) => {
      const txt = h.textContent?.trim().toLowerCase() || "";
      if (
        !txt.includes("real stories") &&
        !txt.includes("testimonials") &&
        !txt.includes("what students") &&
        !txt.includes("what parents") &&
        !txt.includes("student reviews")
      ) {
        return;
      }
      const container = h.closest("section") || h.parentElement;
      if (!container || container.dataset.hgReviewsUpgraded === "1" || container.dataset.hgFaqUpgraded === "1") {
        return;
      }
      container.dataset.hgReviewsUpgraded = "1";

      const videos = [
        { id: "2OkyTuxR5Rs", src: "https://www.youtube.com/embed/2OkyTuxR5Rs" },
        { id: "CN1-XTHTIuk", src: "https://www.youtube.com/embed/CN1-XTHTIuk" },
        { id: "8_En7qWu-Uo", src: "https://www.youtube.com/embed/8_En7qWu-Uo" },
        { id: "9kzNC32RVvs", src: "https://www.youtube.com/embed/9kzNC32RVvs" },
        { id: "M_kyoLUPpSc", src: "https://www.youtube.com/embed/M_kyoLUPpSc" },
        { id: "H_fLfDc5qdU", src: "https://www.youtube.com/embed/H_fLfDc5qdU" },
      ];

      const reviews = [
        {
          name: "Ronak Vaishya",
          role: "Student",
          time: "4 months ago",
          quote: "I scored 94% in class 12th and I would be forever grateful to HomeGuru for helping me build such a strong foundation.",
        },
        {
          name: "Bhagyashri T.",
          role: "Parent",
          time: "a year ago",
          quote: "Choosing an offline tutor was very difficult. When I found HomeGuru I could get tutors for all subjects in one single place.",
        },
        {
          name: "Fahad Khan",
          role: "Student",
          time: "4 months ago",
          quote: "Currently in tenth grade and was facing difficulties in science and maths. Taking 1-1 online classes improved me so much.",
        },
        {
          name: "Kajal Sharma",
          role: "Student",
          time: "4 months ago",
          quote: "HomeGuru has actually brought so much confidence in me. Tutors helped me in maths through 1 to 1 online sessions.",
        },
      ];

      container.innerHTML = `
        <div style="width:100vw;max-width:1280px;margin-left:50%;transform:translateX(-50%);padding:clamp(48px,7vw,88px) clamp(20px,4.5vw,64px);border-top:1px solid rgba(17,17,17,0.08);box-sizing:border-box;">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:16px;">
            ${reviews
              .map(
                (r) => `
              <div style="background:#ffffff;border:1px solid rgba(17,17,17,0.08);border-radius:16px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                    <span style="color:#231c26;font-size:12px;letter-spacing:1px;">★★★★★</span>
                    <span style="font-size:11px;color:#9ca3af;">${r.time}</span>
                  </div>
                  <p style="margin:0;font-size:13.5px;line-height:1.6;color:#3f3f46;">&ldquo;${r.quote}&rdquo;</p>
                </div>
                <div style="display:flex;align-items:center;gap:10px;border-top:1px solid rgba(17,17,17,0.06);padding-top:12px;">
                  <span style="width:32px;height:32px;border-radius:999px;background:#f4f4f3;color:#111111;font-size:12.5px;font-weight:600;display:grid;place-items:center;">${r.name[0]}</span>
                  <div>
                    <div style="font-size:13px;font-weight:600;color:#111111;">${r.name}</div>
                    <div style="font-size:11.5px;color:#6b6b6b;">${r.role} · Google Review</div>
                  </div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;

      container.querySelectorAll<HTMLButtonElement>(".hg-rev-video").forEach((btn) => {
        btn.addEventListener("click", () => {
          const src = btn.getAttribute("data-src");
          if (!src) return;
          const modal = document.createElement("div");
          modal.style.cssText =
            "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.88);display:flex;align-items:center;justify-content:center;padding:20px;";
          modal.innerHTML = `
            <div style="position:relative;width:100%;max-width:760px;aspect-ratio:16/9;background:#000;border-radius:16px;overflow:hidden;">
              <iframe src="${src}?autoplay=1&rel=0" style="width:100%;height:100%;border:none;" allow="autoplay; fullscreen" allowfullscreen></iframe>
            </div>
          `;
          modal.addEventListener("click", () => modal.remove());
          document.body.appendChild(modal);
        });
      });
    });

    // 8c. Upgrade closing "Ready to start ..." CTA card to match landing-page ClosingCta golden background
    Array.from(root.querySelectorAll<HTMLElement>("h2, h3")).forEach((h) => {
      const txt = h.textContent?.trim().toLowerCase() || "";
      if (!txt.startsWith("ready to start") && !txt.startsWith("ready to find") && !txt.startsWith("ready to begin")) {
        return;
      }
      const card = (h.closest("section") || h.parentElement) as HTMLElement | null;
      if (!card || card.dataset.hgCtaUpgraded === "1") return;
      card.dataset.hgCtaUpgraded = "1";

      const titleHtml = h.innerHTML;
      const pEl = card.querySelector("p");
      const subText = pEl?.textContent?.trim() || "Join 30,000+ students learning 1-on-1 with verified tutors across every subject.";
      const linkEl = card.querySelector<HTMLAnchorElement>("a[href]");
      const ctaHref = linkEl?.getAttribute("href") || "/find-tutor";
      const ctaLabel = linkEl?.textContent?.trim() || "Get Started →";

      card.innerHTML = `
        <div style="max-width:1160px;margin:0 auto;padding:clamp(32px,5vw,56px) clamp(16px,3vw,32px);">
          <div style="position:relative;border-radius:24px;overflow:hidden;text-align:center;box-shadow:0 8px 40px rgba(35,28,38,0.1);">
            <div aria-hidden="true" style="position:absolute;inset:0;background-image:url(/bg-paint-peach.webp);background-size:cover;background-position:center;opacity:0.65;z-index:0;"></div>
            <div aria-hidden="true" style="position:absolute;inset:0;background:rgba(255,247,232,0.52);z-index:1;"></div>
            <div style="position:relative;z-index:2;padding:clamp(48px,7vw,92px) clamp(20px,5vw,60px);display:flex;flex-direction:column;align-items:center;gap:20px;">
              <h2 style="margin:0;font-family:'Season Mix',Georgia,serif;font-weight:400;font-size:clamp(1.9rem,4.2vw,3.1rem);line-height:1.1;letter-spacing:-0.03em;color:#111111;max-width:18ch;">${titleHtml}</h2>
              <p style="margin:0;max-width:520px;font-size:clamp(0.95rem,1.6vw,1.08rem);line-height:1.65;color:#4a434d;">${subText}</p>
              <a href="${ctaHref}" style="display:inline-flex;align-items:center;gap:8px;background:#111111;color:#ffffff;padding:12px 26px;border-radius:999px;font-size:0.9rem;font-weight:600;text-decoration:none;">${ctaLabel}</a>
            </div>
          </div>
        </div>
      `;
    });

    // 8d. Upgrade "Everything you need to teach on your own terms" (/become-a-tutor) to 3 alternating 50/50 split rows
    Array.from(root.querySelectorAll<HTMLElement>("h2, h3")).forEach((h) => {
      const txt = h.textContent?.trim().toLowerCase() || "";
      if (!txt.includes("everything you need to teach")) return;
      const section = (h.closest("section") || h.parentElement?.parentElement || h.parentElement) as HTMLElement | null;
      if (!section || section.dataset.hgTeachSplitUpgraded === "1") return;
      section.dataset.hgTeachSplitUpgraded = "1";

      const rows = [
        {
          badge: "01 · ₹500 – ₹3,000+ / HR",
          title: "Set your own rate",
          desc: "Choose your hourly fee and adjust it anytime. Tutors earn ₹40,000–₹1,20,000+ per month based on hours, with guaranteed weekly payouts.",
          linkLabel: "Apply to Teach",
          linkHref: "#apply",
          img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
          imgAlt: "Tutor teaching online from laptop",
          imgFirst: true,
        },
        {
          badge: "02 · 100% REMOTE & FLEXIBLE",
          title: "Teach anytime, anywhere",
          desc: "Define your weekly slots and manage them with full flexibility. No commute, no rigid schedules — teach 1-on-1 from the comfort of home.",
          linkLabel: "Explore Teaching Tools",
          linkHref: "/one-on-one-classes",
          img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
          imgAlt: "Flexible remote teaching setup",
          imgFirst: false,
        },
        {
          badge: "03 · PRE-MATCHED REQUESTS",
          title: "Get students, not cold leads",
          desc: "Connect with serious learners actively looking for 1-on-1 tutoring in your subject. No bidding wars, just verified student matches.",
          linkLabel: "Start Getting Students",
          linkHref: "#apply",
          img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80",
          imgAlt: "Engaged 1-on-1 online tutoring session",
          imgFirst: true,
        },
      ];

      section.innerHTML = `
        <div style="background:#ffffff;padding-top:clamp(56px,7vw,96px);">
          <div style="max-width:760px;margin:0 auto clamp(40px,5vw,64px);padding:0 20px;text-align:center;">
            <span style="display:inline-flex;padding:7px 14px;border-radius:6px;border:1px solid rgba(17,17,17,0.14);font-size:0.6875rem;letter-spacing:0.08em;text-transform:uppercase;color:#4a4a4a;font-weight:500;margin-bottom:16px;">Why Teach With HomeGuru</span>
            <h2 style="margin:0 0 12px;font-weight:400;font-size:clamp(2rem,4.2vw,3.25rem);line-height:1.08;letter-spacing:-0.035em;color:#111111;">Everything you need to teach on your own terms</h2>
            <p style="margin:0;font-size:1rem;color:#6b6b6b;line-height:1.6;">Reliable students, smart live tools, and guaranteed weekly payments.</p>
          </div>

          <div style="max-width:1280px;margin:0 auto;padding:0 clamp(16px,4vw,48px);">
            ${rows
              .map(
                (r, idx) => `
              <div class="hg-split-row" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid rgba(17,17,17,0.09);border-bottom:1px solid rgba(17,17,17,0.09);${idx < rows.length - 1 ? "margin-bottom:clamp(28px,4vw,48px);" : ""}">
                <div class="${r.imgFirst ? "hg-split-img" : "hg-split-text"}" style="${r.imgFirst ? "border-right:1px solid rgba(17,17,17,0.09);padding:clamp(12px,1.8vw,22px);" : "border-right:1px solid rgba(17,17,17,0.09);padding:clamp(24px,3.5vw,44px);display:flex;flex-direction:column;justify-content:space-between;min-height:clamp(240px,27vw,370px);"}">
                  ${
                    r.imgFirst
                      ? `<img src="${r.img}" alt="${r.imgAlt}" style="width:100%;height:clamp(240px,27vw,370px);object-fit:cover;display:block;border-radius:4px;" />`
                      : `<div>
                          <span style="display:inline-block;padding:5px 10px;border-radius:4px;border:1px solid rgba(17,17,17,0.14);font-family:ui-monospace,monospace;font-size:0.6875rem;letter-spacing:0.08em;color:#4a4a4a;margin-bottom:14px;">${r.badge}</span>
                          <h3 style="margin:0 0 12px;font-weight:400;font-size:clamp(1.6rem,2.7vw,2.25rem);line-height:1.1;letter-spacing:-0.03em;color:#111111;">${r.title}</h3>
                          <p style="margin:0;max-width:40ch;font-size:0.9rem;line-height:1.6;color:#52525b;">${r.desc}</p>
                        </div>
                        <div style="padding-top:20px;">
                          <a href="${r.linkHref}" style="font-size:0.875rem;font-weight:500;color:#111111;text-decoration:underline;text-underline-offset:4px;">${r.linkLabel}</a>
                        </div>`
                  }
                </div>
                <div class="${r.imgFirst ? "hg-split-text" : "hg-split-img"}" style="${r.imgFirst ? "padding:clamp(24px,3.5vw,44px);display:flex;flex-direction:column;justify-content:space-between;min-height:clamp(240px,27vw,370px);" : "padding:clamp(12px,1.8vw,22px);"}">
                  ${
                    r.imgFirst
                      ? `<div>
                          <span style="display:inline-block;padding:5px 10px;border-radius:4px;border:1px solid rgba(17,17,17,0.14);font-family:ui-monospace,monospace;font-size:0.6875rem;letter-spacing:0.08em;color:#4a4a4a;margin-bottom:14px;">${r.badge}</span>
                          <h3 style="margin:0 0 12px;font-weight:400;font-size:clamp(1.6rem,2.7vw,2.25rem);line-height:1.1;letter-spacing:-0.03em;color:#111111;">${r.title}</h3>
                          <p style="margin:0;max-width:40ch;font-size:0.9rem;line-height:1.6;color:#52525b;">${r.desc}</p>
                        </div>
                        <div style="padding-top:20px;">
                          <a href="${r.linkHref}" style="font-size:0.875rem;font-weight:500;color:#111111;text-decoration:underline;text-underline-offset:4px;">${r.linkLabel}</a>
                        </div>`
                      : `<img src="${r.img}" alt="${r.imgAlt}" style="width:100%;height:clamp(240px,27vw,370px);object-fit:cover;display:block;border-radius:4px;" />`
                  }
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          <style>
            @media (max-width: 899px) {
              .hg-split-row { grid-template-columns: 1fr !important; }
              .hg-split-row > div { border-right: none !important; min-height: auto !important; }
              .hg-split-img { order: 1; }
              .hg-split-text { order: 2; }
            }
          </style>
        </div>
      `;
    });

    // 8e. Upgrade "Subjects We Cover" to subject icon grid cards & "Simple Pricing" to /pricing 4-column UI
    Array.from(root.querySelectorAll<HTMLElement>("h2, h3")).forEach((h) => {
      const txt = h.textContent?.trim().toLowerCase() || "";

      if (txt === "subjects we cover" || txt.startsWith("subjects we cover")) {
        const sec = (h.closest("section") || h.parentElement) as HTMLElement | null;
        if (!sec || sec.dataset.hgSubjGrid === "1") return;
        const links = Array.from(sec.querySelectorAll<HTMLAnchorElement>("a[href]"));
        if (links.length === 0) return;
        sec.dataset.hgSubjGrid = "1";
        const parent = links[0].parentElement;
        if (parent) {
          parent.style.cssText =
            "display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:16px;";
        }
        links.forEach((a) => {
          const label = a.textContent?.trim() || "";
          if (!label || label.length > 32) return;
          a.style.cssText =
            "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px 10px;border-radius:10px;background:#ffffff;border:1px solid rgba(17,17,17,0.08);text-decoration:none;color:#111111;font-size:12.5px;font-weight:500;text-align:center;";
          a.innerHTML = `${getSubjectIconSvg(label)}<span>${label}</span>`;
        });
      }

      if (txt === "simple pricing" || txt.startsWith("simple pricing")) {
        const sec = (h.closest("section") || h.parentElement) as HTMLElement | null;
        if (!sec || sec.dataset.hgPricingUpgraded === "1") return;
        sec.dataset.hgPricingUpgraded = "1";

        const cards = [
          {
            badge: "Most popular",
            name: "School Subjects",
            sub: "Maths, Science, English, Hindi, Social Science (Class 1–12)",
            price: "₹199",
            note: "CBSE, ICSE, IB, IGCSE, State Board",
            href: "/find-tutor?q=CBSE",
            cta: "Find School Tutors",
            feats: ["1-on-1 live HD video class", "Shared interactive whiteboard", "Homework & exam revision", "Parent progress updates"],
          },
          {
            badge: null,
            name: "Competitive Exams",
            sub: "JEE, NEET, UPSC, CLAT, SAT, IELTS, GATE, CAT",
            price: "₹399",
            note: "Expert faculty, personalised strategy",
            href: "/exams",
            cta: "Explore Exam Prep",
            feats: ["Expert IIT / Medical mentors", "Personalised rank strategy", "PYQs & chapter-wise drills", "Weekly analytics"],
          },
          {
            badge: null,
            name: "Languages",
            sub: "English speaking, French, German, Spanish, Hindi, Sanskrit",
            price: "₹299",
            note: "Conversational + academic",
            href: "/find-tutor?q=English",
            cta: "Find Language Tutors",
            feats: ["Conversational + academic fluency", "Live 1-on-1 speaking practice", "Grammar & writing coaching", "Flexible scheduling"],
          },
          {
            badge: null,
            name: "Skills & Hobbies",
            sub: "Coding, Music, Chess, Art, Dance, Yoga",
            price: "₹249",
            note: "All levels, all ages",
            href: "/find-tutor?q=Coding",
            cta: "Explore Skills Tutors",
            feats: ["All levels, all ages welcome", "Hands-on 1-on-1 coaching", "Free 30-min trial demo", "Switch mentors anytime"],
          },
        ];

        sec.innerHTML = `
          <div style="max-width:1320px;margin:0 auto;padding:clamp(40px,6vw,72px) clamp(16px,4vw,32px);">
            <div style="text-align:center;max-width:680px;margin:0 auto clamp(28px,4vw,44px);">
              <span style="display:inline-flex;padding:6px 12px;border-radius:6px;border:1px solid rgba(17,17,17,0.14);font-size:0.6875rem;letter-spacing:0.08em;text-transform:uppercase;color:#4a4a4a;font-weight:500;margin-bottom:14px;">Simple Pricing</span>
              <h2 style="margin:0 0 10px;font-weight:400;font-size:clamp(1.85rem,3.6vw,2.75rem);line-height:1.08;letter-spacing:-0.035em;color:#111111;">Transparent 1-on-1 pricing</h2>
              <p style="margin:0;font-size:0.95rem;color:#6b6b6b;">Every category starts with a free 30–45 minute demo class.</p>
            </div>
            <div class="hg-sp-grid" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;align-items:stretch;">
              ${cards
                .map(
                  (c) => `
                <div style="position:relative;background:#ffffff;border:1px solid rgba(17,17,17,0.12);border-radius:20px;padding:24px 20px;display:flex;flex-direction:column;justify-content:space-between;gap:18px;">
                  ${c.badge ? `<span style="position:absolute;top:-11px;left:20px;background:#d9f99d;color:#111111;font-size:11px;font-weight:600;padding:4px 11px;border-radius:999px;">${c.badge}</span>` : ""}
                  <div>
                    <h3 style="margin:0 0 8px;font-size:1.2rem;font-weight:500;letter-spacing:-0.02em;color:#111111;">${c.name}</h3>
                    <p style="margin:0 0 18px;font-size:0.82rem;color:#52525b;line-height:1.5;min-height:40px;">${c.sub}</p>
                    <div style="margin-bottom:16px;">
                      <div style="display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:clamp(2rem,3vw,2.65rem);font-weight:600;letter-spacing:-0.04em;line-height:1;color:#111111;">${c.price}</span>
                        <span style="font-size:0.78rem;color:#6b6b6b;">/session onwards · free demo first</span>
                      </div>
                      <div style="font-size:0.75rem;color:#6b6b6b;margin-top:6px;">${c.note}</div>
                    </div>
                    <a href="${c.href}" style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:6px 6px 6px 14px;border-radius:999px;background:${c.badge ? "#111111" : "#fdf3e1"};color:${c.badge ? "#ffffff" : "#111111"};font-size:0.82rem;font-weight:600;text-decoration:none;margin-bottom:18px;">
                      <span style="flex:1;text-align:center;">${c.cta}</span>
                      <span style="width:30px;height:30px;border-radius:50%;background:${c.badge ? "#ffffff" : "#111111"};color:${c.badge ? "#111111" : "#ffffff"};display:grid;place-items:center;font-size:0.8rem;flex-shrink:0;">↗</span>
                    </a>
                    <ul style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:9px;">
                      ${c.feats.map((f) => `<li style="display:flex;align-items:flex-start;gap:8px;font-size:0.8rem;color:#3f3f46;line-height:1.45;"><span style="font-weight:700;">✓</span><span>${f}</span></li>`).join("")}
                    </ul>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
            <style>
              @media (max-width: 1099px) { .hg-sp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }
              @media (max-width: 639px) { .hg-sp-grid { grid-template-columns: 1fr !important; } }
            </style>
          </div>
        `;
      }
    });

    // 9. Handle form submissions inside mirrored HTML (all mandatory except inquiry, 10-digit mobile, .com email)
    const handleSubmit = (e: Event) => {
      const form = (e.target as HTMLElement | null)?.closest("form") as HTMLFormElement | null;
      if (!form || !root.contains(form)) return;
      e.preventDefault();

      const oldError = form.querySelector<HTMLDivElement>(".hg-form-error");
      if (oldError) oldError.remove();
      const oldSuccess = form.querySelector<HTMLDivElement>(".hg-form-success");
      if (oldSuccess) oldSuccess.remove();

      const showFormError = (msg: string, focusEl?: HTMLElement) => {
        const err = document.createElement("div");
        err.className = "hg-form-error";
        err.style.cssText =
          "margin-top:10px;padding:10px 14px;border-radius:8px;background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;font-size:13px;font-weight:500;text-align:center;";
        err.textContent = msg;
        form.appendChild(err);
        focusEl?.focus();
      };

      const fields = Array.from(
        form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
          "input:not([type='hidden']):not([type='checkbox']):not([type='radio']), select, textarea"
        )
      );

      for (const el of fields) {
        const hint = `${el.tagName} ${el.getAttribute("type") || ""} ${el.name} ${el.id} ${el.getAttribute("placeholder") || ""} ${el.getAttribute("aria-label") || ""}`.toLowerCase();
        const isInquiry =
          hint.includes("inquiry") ||
          hint.includes("enquiry") ||
          hint.includes("message") ||
          hint.includes("note") ||
          el.tagName === "TEXTAREA";

        const val = el.value.trim();

        if (!isInquiry && !val) {
          showFormError("Please fill in all required fields before submitting.", el);
          return;
        }

        if (val && (hint.includes("tel") || hint.includes("mobile") || hint.includes("phone"))) {
          if (!/^\d{10}$/.test(val)) {
            showFormError("Please enter a valid 10-digit mobile number.", el);
            return;
          }
        }

        if (val && (hint.includes("email") || hint.includes("mail"))) {
          if (!/^[^\s@]+@[^\s@]+\.com$/i.test(val)) {
            showFormError("Please enter a valid email address ending with .com.", el);
            return;
          }
        }
      }

      const banner = document.createElement("div");
      banner.className = "hg-form-success";
      banner.style.cssText =
        "margin-top:12px;padding:12px 14px;border-radius:8px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;font-size:13px;font-weight:500;text-align:center;";
      banner.textContent =
        "Thank you! Your free demo request has been received. Our academic counsellor will reach out shortly.";
      form.appendChild(banner);
      form.reset();
    };

    // 9. Delegated click handler for links, accordions, tutor cards & Book Demo buttons
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (anchor) {
        const href = anchor.getAttribute("href") || "";
        if (href.startsWith("/") && !href.startsWith("//") && anchor.target !== "_blank") {
          e.preventDefault();
          router.push(href);
          return;
        }
      }

      const tcBtn = target.closest(".tc-btn") as HTMLElement | null;
      if (tcBtn) {
        e.preventDefault();
        e.stopPropagation();
        const card = tcBtn.closest(".tc-card");
        const tutorName = card?.querySelector(".tc-name")?.textContent?.trim() || "";
        router.push(tutorName ? `/free-demo?tutor=${encodeURIComponent(tutorName)}` : "/free-demo");
        return;
      }

      const tcCard = target.closest(".tc-card") as HTMLElement | null;
      if (tcCard && !target.closest("button") && !target.closest("a")) {
        const name = tcCard.querySelector(".tc-name")?.textContent?.trim() || "Verified Tutor";
        const slug = slugifyName(name) || "tutor";
        const img = tcCard.querySelector<HTMLImageElement>(".tc-avatar-img")?.src || "";
        const subjects = Array.from(tcCard.querySelectorAll(".tc-pill"))
          .map((el) => el.textContent?.trim())
          .filter(Boolean) as string[];
        const rating = tcCard.querySelector(".tc-rating")?.textContent?.replace(/[^\d.]/g, "") || "4.9";
        const exp = tcCard.querySelector(".tc-exp")?.textContent?.trim() || "5+ yrs";
        const lang = tcCard.querySelector(".tc-lang")?.textContent?.trim() || "English, Hindi";
        const desc = tcCard.querySelector(".tc-desc")?.textContent?.trim() || "";
        const price = tcCard.querySelector(".tc-price-val")?.textContent?.trim() || "";

        try {
          sessionStorage.setItem(
            "hg_tutor_preview",
            JSON.stringify({ slug, name, img, subjects, rating, exp, lang, desc, price })
          );
        } catch {
          // ignore storage errors
        }
        router.push(`/teacher/${slug}`);
        return;
      }

      const btn = target.closest("button") as HTMLButtonElement | null;
      if (!btn) return;

      const expanded = btn.getAttribute("aria-expanded");
      const controlsId = btn.getAttribute("aria-controls");
      if (expanded !== null) {
        const next = expanded !== "true";
        btn.setAttribute("aria-expanded", String(next));
        if (controlsId) {
          const panel = document.getElementById(controlsId);
          if (panel) {
            panel.style.display = next ? "block" : "none";
            panel.style.maxHeight = next ? "1000px" : "0px";
            panel.style.opacity = next ? "1" : "0";
          }
        } else if (btn.nextElementSibling instanceof HTMLElement) {
          const sib = btn.nextElementSibling;
          const isHidden = sib.style.display === "none" || getComputedStyle(sib).display === "none";
          sib.style.display = isHidden ? "block" : "none";
        }
      }
    };

    root.addEventListener("click", handleClick);
    root.addEventListener("submit", handleSubmit);
    return () => {
      root.removeEventListener("click", handleClick);
      root.removeEventListener("submit", handleSubmit);
    };
  }, [pathname, router]);

  return (
    <div ref={rootRef} className="hg-mirrored-root pl">
      {children}
    </div>
  );
}
