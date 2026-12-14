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
  const cityPhotos: Record<string, string> = {
    delhi: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Forecourt%2C_Rashtrapati_Bhavan_-_1.jpg/330px-Forecourt%2C_Rashtrapati_Bhavan_-_1.jpg",
    mumbai: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Mumbai_Bandra-Worli_Sea_Link.jpg/330px-Mumbai_Bandra-Worli_Sea_Link.jpg",
    bangalore: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/UB_City%2C_Bangalore.JPG/330px-UB_City%2C_Bangalore.JPG",
    bengaluru: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/UB_City%2C_Bangalore.JPG/330px-UB_City%2C_Bangalore.JPG",
    hyderabad: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Aerial_view_of_Durgam_cheruvu_and_Hitech_CIty.jpg/330px-Aerial_view_of_Durgam_cheruvu_and_Hitech_CIty.jpg",
    chennai: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Chennai_Central.jpg/330px-Chennai_Central.jpg",
    kolkata: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Kolkata_maidan.jpg/330px-Kolkata_maidan.jpg",
    pune: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Pune_West_skyline_-_March_2017.jpg/330px-Pune_West_skyline_-_March_2017.jpg",
    jaipur: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/330px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
    ahmedabad: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Sabarmati_riverside.jpg/330px-Sabarmati_riverside.jpg",
    lucknow: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Harzratganj_Market%2C_Lucknow.jpg/330px-Harzratganj_Market%2C_Lucknow.jpg",
    chandigarh: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Open_Hand_monument%2C_Chandigarh.jpg/330px-Open_Hand_monument%2C_Chandigarh.jpg",
    kochi: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Kochi_Skyline.jpg/330px-Kochi_Skyline.jpg",
    noida: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/HCL_Tech_Noida_SEZ_Campus.png/330px-HCL_Tech_Noida_SEZ_Campus.png",
    gurgaon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Cyber_City_View.jpg/330px-Cyber_City_View.jpg",
    indore: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Indore_Rajwada01.jpg/330px-Indore_Rajwada01.jpg",
    bhopal: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Deewali_New_market.jpg/330px-Deewali_New_market.jpg",
    patna: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Patna_high_court1.jpg/330px-Patna_high_court1.jpg",
    surat: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Gezicht_op_de_haven_van_S%C5%ABrat_%28Gujar%C4%81t%29%2C_SK-A-4778.jpg/330px-Gezicht_op_de_haven_van_S%C5%ABrat_%28Gujar%C4%81t%29%2C_SK-A-4778.jpg",
    dehradun: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Dehradun_view_from_maggi_point.jpg/330px-Dehradun_view_from_maggi_point.jpg",
    nagpur: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Deekshabhoomi_Nagpur.jpg/330px-Deekshabhoomi_Nagpur.jpg",
    visakhapatnam: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/What_is_Shipyard.jpg/330px-What_is_Shipyard.jpg",
    coimbatore: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Adiyogi_Shiva_steel_burst_2018.jpg/330px-Adiyogi_Shiva_steel_burst_2018.jpg",
    vadodara: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Lakshmi_Vilas_Palace%2C_Vadodara.jpg/330px-Lakshmi_Vilas_Palace%2C_Vadodara.jpg",
    varanasi: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Varanasi%2C_India%2C_Ghats%2C_Cremation_ceremony_in_progress.jpg/330px-Varanasi%2C_India%2C_Ghats%2C_Cremation_ceremony_in_progress.jpg",
    agra: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Taj_Mahal%2C_Agra%2C_India.jpg/330px-Taj_Mahal%2C_Agra%2C_India.jpg",
    meerut: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Mustafa_Castle_--_night_shot.jpg/330px-Mustafa_Castle_--_night_shot.jpg",
    kanpur: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/JKTemple.JPG/330px-JKTemple.JPG",
    bhubaneswar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Bhubaneswar_skyline_121224.jpg/330px-Bhubaneswar_skyline_121224.jpg",
    ranchi: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Hundru_Falls%2C_Jharkhand%2C_India_4.jpg/330px-Hundru_Falls%2C_Jharkhand%2C_India_4.jpg",
    udaipur: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Evening_view%2C_City_Palace%2C_Udaipur.jpg/330px-Evening_view%2C_City_Palace%2C_Udaipur.jpg",
    nashik: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Trimbakeshwar_Temple-Nashik-Maharashtra-1.jpg/330px-Trimbakeshwar_Temple-Nashik-Maharashtra-1.jpg",
    mysore: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Mysuru_Montage.jpg/330px-Mysuru_Montage.jpg",
    madurai: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg/330px-An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg",
    ludhiana: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/330px-The_Golden_Temple_of_Amrithsar_7.jpg",
    amritsar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/330px-The_Golden_Temple_of_Amrithsar_7.jpg",
    raipur: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Sri_Ram_Mandir_raipur_.jpg/330px-Sri_Ram_Mandir_raipur_.jpg",
    vijayawada: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Prakasham_Barriage%2C_Vijayawada.jpg/330px-Prakasham_Barriage%2C_Vijayawada.jpg",
    allahabad: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/NorthIndiaCircuit_250.jpg/330px-NorthIndiaCircuit_250.jpg",
    prayagraj: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/NorthIndiaCircuit_250.jpg/330px-NorthIndiaCircuit_250.jpg",
    jodhpur: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Mehrangarh_Fort_sanhita.jpg/330px-Mehrangarh_Fort_sanhita.jpg",
    uae: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/330px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg",
    uk: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg/330px-Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg",
    usa: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/330px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg",
    maharashtra: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Mumbai_Bandra-Worli_Sea_Link.jpg/330px-Mumbai_Bandra-Worli_Sea_Link.jpg",
    karnataka: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/UB_City%2C_Bangalore.JPG/330px-UB_City%2C_Bangalore.JPG",
    kerala: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Kochi_Skyline.jpg/330px-Kochi_Skyline.jpg",
    "tamil nadu": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Chennai_Central.jpg/330px-Chennai_Central.jpg",
    rajasthan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/330px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
    gujarat: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Sabarmati_riverside.jpg/330px-Sabarmati_riverside.jpg",
    "uttar pradesh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Harzratganj_Market%2C_Lucknow.jpg/330px-Harzratganj_Market%2C_Lucknow.jpg",
    "west bengal": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Kolkata_maidan.jpg/330px-Kolkata_maidan.jpg",
    bihar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Patna_high_court1.jpg/330px-Patna_high_court1.jpg",
    punjab: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/330px-The_Golden_Temple_of_Amrithsar_7.jpg",
    telangana: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Aerial_view_of_Durgam_cheruvu_and_Hitech_CIty.jpg/330px-Aerial_view_of_Durgam_cheruvu_and_Hitech_CIty.jpg",
  };

  let imgUrl = "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Taj_Mahal%2C_Agra%2C_India.jpg/330px-Taj_Mahal%2C_Agra%2C_India.jpg";
  for (const [key, url] of Object.entries(cityPhotos)) {
    if (c.includes(key)) {
      imgUrl = url;
      break;
    }
  }

  return `
    <div style="width:100%;height:76px;border-radius:8px;overflow:hidden;border:1px solid rgba(17,17,17,0.06);background:#f4f4f3;">
      <img src="${imgUrl}" alt="${city}" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block;" />
    </div>
  `;
}

interface FlowStep {
  n: string;
  title: string;
  desc: string;
  img: string;
}

function renderLandingFlowHtml({
  kicker,
  headline,
  ctaHref,
  ctaLabel,
  steps,
}: {
  kicker: string;
  headline: string;
  ctaHref: string;
  ctaLabel: string;
  steps: FlowStep[];
}): string {
  return `
    <div style="width:100vw;max-width:1320px;margin-left:50%;transform:translateX(-50%);padding:clamp(48px,7vw,88px) clamp(20px,4.5vw,64px);border-top:1px solid rgba(17,17,17,0.08);border-bottom:1px solid rgba(17,17,17,0.08);box-sizing:border-box;">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;padding-bottom:28px;margin-bottom:32px;border-bottom:1px solid rgba(17,17,17,0.08);">
        <div>
          <p style="margin:0 0 10px;font-size:11px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;color:#555;">${kicker}</p>
          <h2 style="margin:0;font-weight:400;font-size:clamp(2rem,3.8vw,3rem);line-height:1.08;letter-spacing:-0.035em;color:#111111;">${headline}</h2>
        </div>
        <a href="${ctaHref}" style="display:inline-flex;align-items:center;padding:12px 24px;border-radius:6px;background:#111111;color:#ffffff;font-size:14px;font-weight:500;text-decoration:none;">${ctaLabel}</a>
      </div>
      <div class="hg-teach-flow-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:clamp(28px,5vw,64px);align-items:start;">
        <div style="position:sticky;top:88px;background:#f4f4f3;border:1px solid rgba(17,17,17,0.08);border-radius:4px;padding:clamp(32px,5vw,64px) clamp(20px,3vw,44px);display:flex;align-items:center;justify-content:center;">
          <div style="width:100%;aspect-ratio:16/10;border-radius:8px;overflow:hidden;background:#ffffff;border:1px solid rgba(17,17,17,0.09);box-shadow:0 18px 44px rgba(17,17,17,0.07);">
            <img class="hg-flow-preview-img" src="${steps[0]?.img || "/findtutor.png"}" alt="${headline}" style="width:100%;height:100%;object-fit:cover;display:block;transition:opacity 0.25s ease;" />
          </div>
        </div>
        <div style="display:flex;flex-direction:column;">
          ${steps
            .map(
              (s, i) => `
            <div class="hg-teach-step" data-img="${s.img}" style="cursor:pointer;padding:clamp(28px,4vw,48px) 0;${i < steps.length - 1 ? "border-bottom:1px solid rgba(17,17,17,0.08);" : ""}opacity:${i === 0 ? "1" : "0.48"};transition:opacity 0.3s ease;">
              <p style="margin:0 0 12px;font-family:ui-monospace,monospace;font-size:13px;letter-spacing:0.08em;color:#111111;">[ ${s.n} ]</p>
              <h3 style="margin:0 0 12px;font-weight:400;font-size:clamp(1.5rem,2.5vw,2.15rem);letter-spacing:-0.03em;line-height:1.12;color:#111111;">${s.title}</h3>
              <p style="margin:0;font-size:15px;line-height:1.6;color:#6b6b6b;max-width:44ch;">${s.desc}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function bindLandingFlowInteractions(container: HTMLElement, root: HTMLElement) {
  let anc: HTMLElement | null = container;
  while (anc && anc !== root) {
    anc.style.overflow = "visible";
    anc = anc.parentElement;
  }

  const imgEl = container.querySelector<HTMLImageElement>(".hg-flow-preview-img");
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

    // 6b. Upgrade /free-demo: form attached on complete right side, subject logos, landing-page How It Works & FAQs
    if (pathname === "/free-demo") {
      const mainEl = root.querySelector<HTMLElement>("main");
      const asideEl = root.querySelector<HTMLElement>("aside");
      const splitWrap = asideEl?.parentElement as HTMLElement | null;
      const leftCol = splitWrap?.firstElementChild as HTMLElement | null;
      const breadcrumbWrap = mainEl?.firstElementChild as HTMLElement | null;

      if (mainEl && asideEl && splitWrap && leftCol && splitWrap.dataset.hgFreeDemoUpgraded !== "1") {
        splitWrap.dataset.hgFreeDemoUpgraded = "1";
        mainEl.style.background = "#ffffff";

        if (breadcrumbWrap && breadcrumbWrap !== splitWrap) {
          breadcrumbWrap.style.maxWidth = "1320px";
          breadcrumbWrap.style.padding = "16px clamp(20px, 4vw, 48px) 0";
        }

        splitWrap.classList.add("hg-fd-split");
        splitWrap.style.cssText =
          "max-width:1320px;margin:0 auto;padding:32px clamp(20px,4vw,48px) 56px;display:flex;gap:clamp(24px,3.5vw,48px);align-items:flex-start;justify-content:space-between;";
        leftCol.style.cssText = "flex:1;min-width:0;display:flex;flex-direction:column;gap:32px;";
        asideEl.classList.add("hg-fd-aside");
        asideEl.style.cssText = "width:clamp(320px,34vw,420px);flex-shrink:0;margin-left:auto;position:sticky;top:88px;";

        if (!root.querySelector("#hg-fd-responsive-style")) {
          const styleTag = document.createElement("style");
          styleTag.id = "hg-fd-responsive-style";
          styleTag.textContent = `
            @media (max-width: 767px) {
              .hg-fd-split { flex-direction: column !important; gap: 32px !important; }
              .hg-fd-aside { width: 100% !important; position: static !important; margin-left: 0 !important; }
            }
          `;
          root.appendChild(styleTag);
        }

        // Add subject logos to "Popular Subjects for Free Demo"
        const sections = Array.from(leftCol.querySelectorAll<HTMLElement>(":scope > section"));
        sections.forEach((sec) => {
          const h2Text = sec.querySelector("h2")?.textContent?.trim().toLowerCase() || "";
          if (h2Text.includes("popular subjects")) {
            const links = Array.from(sec.querySelectorAll<HTMLAnchorElement>("a[href]"));
            const grid = links[0]?.parentElement;
            if (grid) {
              grid.style.cssText =
                "display:grid;grid-template-columns:repeat(auto-fill,minmax(136px,1fr));gap:10px;margin-top:12px;";
            }
            links.forEach((a) => {
              const rawLabel = a.textContent?.trim() || "";
              const cleanLabel = rawLabel.replace(/^Free\s+/i, "").replace(/\s+Demo$/i, "").trim() || rawLabel;
              a.style.cssText =
                "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px 10px;border-radius:10px;background:#ffffff;border:1px solid rgba(17,17,17,0.08);text-decoration:none;color:#111111;font-size:12.5px;font-weight:500;text-align:center;transition:border-color 0.2s,box-shadow 0.2s;";
              a.innerHTML = `${getSubjectIconSvg(cleanLabel)}<span>${cleanLabel}</span><span style="font-size:10.5px;color:#6b6b6b;font-weight:400;">Free Demo</span>`;
            });
          } else if (h2Text.includes("how the free demo works")) {
            // Move out of narrow left column so it spans full width like landing page
            mainEl.appendChild(sec);
            sec.dataset.hgUpgraded = "1";
            sec.innerHTML = renderLandingFlowHtml({
              kicker: "How it works",
              headline: "How the free demo works.",
              ctaHref: "/find-tutor",
              ctaLabel: "Find a Tutor",
              steps: [
                { n: "01", title: "Fill the form", desc: "Tell us your subject, city, and preferred time so we can match your needs.", img: "/findtutor.png" },
                { n: "02", title: "Get matched", desc: "We match you with the best available verified tutor for your board and goals.", img: "/bookdemo.png" },
                { n: "03", title: "Attend your demo", desc: "Join the live 1-on-1 video session with shared whiteboard and ask questions freely.", img: "/videocall-new.png" },
                { n: "04", title: "Decide freely", desc: "Continue only if you are 100% satisfied. Zero obligation and no hidden charges.", img: "/guruaislide.png" },
              ],
            });
            bindLandingFlowInteractions(sec, root);
          } else if (h2Text === "faqs" || h2Text.includes("frequently asked")) {
            // Move FAQs out of left column so Section 8 upgrades it full-width like landing page
            mainEl.appendChild(sec);
          }
        });
      }
    }

    // 6c. Upgrade /tutors: subject logos in Browse by Subject, city images in Popular Combinations & Browse by City
    if (pathname === "/tutors") {
      const sections = Array.from(root.querySelectorAll<HTMLElement>("section"));
      sections.forEach((sec) => {
        if (sec.dataset.hgTutorsUpgraded === "1") return;
        const heading = sec.querySelector("p, h2, h3");
        const title = heading?.textContent?.trim().toLowerCase() || "";
        const links = Array.from(sec.querySelectorAll<HTMLAnchorElement>("a[href]"));
        if (links.length === 0) return;
        const grid = links[0].parentElement;
        if (!grid) return;

        if (title.includes("browse by subject")) {
          sec.dataset.hgTutorsUpgraded = "1";
          grid.style.cssText =
            "display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:12px;";
          links.forEach((a) => {
            const label = a.textContent?.trim() || "";
            a.removeAttribute("onmouseover");
            a.removeAttribute("onmouseout");
            a.style.cssText =
              "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px 12px;border-radius:12px;background:#ffffff;border:1px solid rgba(17,17,17,0.08);text-decoration:none;color:#111111;text-align:center;transition:border-color 0.2s,box-shadow 0.2s;";
            a.innerHTML = `${getSubjectIconSvg(label)}<span style="font-size:13px;font-weight:600;color:#111111;">${label}</span><span style="font-size:11px;color:#6b6b6b;">Verified 1-on-1 Tutors</span>`;
          });
        } else if (title.includes("popular combinations")) {
          sec.dataset.hgTutorsUpgraded = "1";
          grid.style.cssText =
            "display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px;";
          links.forEach((a) => {
            const spans = Array.from(a.querySelectorAll("span"));
            const subject = spans[0]?.textContent?.trim() || "";
            const city = spans[2]?.textContent?.trim() || a.textContent?.split(" in ").pop()?.trim() || "";
            a.removeAttribute("onmouseover");
            a.removeAttribute("onmouseout");
            a.style.cssText =
              "display:flex;flex-direction:column;gap:10px;padding:10px;border-radius:12px;background:#ffffff;border:1px solid rgba(17,17,17,0.08);text-decoration:none;color:#111111;transition:border-color 0.2s,box-shadow 0.2s;";
            a.innerHTML = `${getCityGraphicSvg(city)}<div style="padding:0 4px 4px;font-size:13px;font-weight:600;color:#111111;">${subject} <span style="font-weight:400;color:#6b6b6b;">in</span> <span style="color:#d9911e;">${city}</span></div>`;
          });
        } else if (title.includes("browse by city")) {
          sec.dataset.hgTutorsUpgraded = "1";
          grid.style.cssText =
            "display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;";
          links.forEach((a) => {
            const spans = Array.from(a.querySelectorAll("span"));
            const city = spans[0]?.textContent?.trim() || a.textContent?.trim() || "";
            const state = spans[1]?.textContent?.trim() || "";
            a.removeAttribute("onmouseover");
            a.removeAttribute("onmouseout");
            a.style.cssText =
              "display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;border-radius:12px;background:#ffffff;border:1px solid rgba(17,17,17,0.08);text-decoration:none;color:#111111;text-align:center;transition:border-color 0.2s,box-shadow 0.2s;";
            a.innerHTML = `${getCityGraphicSvg(city)}<div style="display:flex;flex-direction:column;gap:2px;padding-bottom:2px;"><span style="font-size:13px;font-weight:600;color:#111111;">${city}</span>${state ? `<span style="font-size:11px;color:#6b6b6b;">${state}</span>` : ""}</div>`;
          });
        }
      });
    }

    // 6d. Upgrade /how-it-works: full landing-page step flow for For Students & rich 4-step content for For Tutors
    if (pathname === "/how-it-works") {
      const sections = Array.from(root.querySelectorAll<HTMLElement>("section"));
      sections.forEach((sec) => {
        if (sec.dataset.hgHowPageUpgraded === "1") return;
        const h2 = sec.querySelector("h2");
        const title = h2?.textContent?.trim().toLowerCase() || "";

        if (title === "for students") {
          sec.dataset.hgHowPageUpgraded = "1";
          sec.innerHTML = `
            ${renderLandingFlowHtml({
              kicker: "For Students & Parents",
              headline: "From first search to first A+.",
              ctaHref: "/find-tutor",
              ctaLabel: "Find Your Tutor — Free Demo",
              steps: [
                { n: "01", title: "Browse & match with verified tutors", desc: "Search 10,000+ background-verified tutors by subject, board (CBSE, ICSE, IB, IGCSE), city, or competitive exam. Compare ratings, experience, and hourly rates.", img: "/findtutor.png" },
                { n: "02", title: "Book a free 30–45 min demo", desc: "Pick any tutor and select a convenient time slot for a live 1-on-1 trial session. No credit card required and zero obligation to continue.", img: "/bookdemo.png" },
                { n: "03", title: "Learn 1-on-1 live with zero distractions", desc: "Attend interactive HD video classes with a shared whiteboard, screen sharing, and personalised attention tailored to your pace and goals.", img: "/videocall-new.png" },
                { n: "04", title: "Practise, revise and track progress", desc: "Guru AI predicts exam patterns, sets adaptive practice between sessions, and keeps weekly progress reports visible to you and your parents.", img: "/guruaislide.png" },
              ],
            })}
          `;
          bindLandingFlowInteractions(sec, root);
        } else if (title === "for tutors") {
          sec.dataset.hgHowPageUpgraded = "1";
          const tutorSteps = [
            { n: "01", title: "Create Your Tutor Profile", desc: "Sign up in 5 minutes, list your subjects, boards, qualifications, and teaching style, and set your own hourly fee (₹500–₹3,000+/hr)." },
            { n: "02", title: "Complete Verification & Demo", desc: "Upload your ID and academic certificates, pass a quick subject check, and complete a short live demo evaluation to earn the HomeGuru Verified badge." },
            { n: "03", title: "Teach 1-on-1 Live Online", desc: "Receive pre-matched student requests with zero cold calls or bidding wars. Teach from anywhere using built-in HD video, shared whiteboard, and Guru AI." },
            { n: "04", title: "Get Paid Weekly, On Time", desc: "Track every completed session in your dashboard and receive reliable weekly payouts directly to your bank account." },
          ];
          const highlights = ["₹40k–₹1.2L+/mo Earning Potential", "100% Remote & Flexible", "Zero Batch Noise", "Guaranteed Weekly Payouts"];

          sec.innerHTML = `
            <div style="padding:clamp(32px,5vw,56px) 0;">
              <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px;">
                <div>
                  <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#6b6b6b;">For Tutors</p>
                  <h2 style="margin:0;font-weight:400;font-size:clamp(1.75rem,3.2vw,2.5rem);line-height:1.1;letter-spacing:-0.03em;color:#111111;">Teach on your own terms, from anywhere.</h2>
                </div>
                <a href="/become-a-tutor" style="display:inline-flex;align-items:center;gap:8px;background:#111111;color:#ffffff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:999px;text-decoration:none;">Become a Tutor →</a>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px;">
                ${highlights.map((h) => `<span style="font-size:12px;font-weight:500;color:#111111;background:#f7f6f4;border:1px solid rgba(17,17,17,0.08);padding:6px 12px;border-radius:999px;">✓ ${h}</span>`).join("")}
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr));gap:16px;">
                ${tutorSteps
                  .map(
                    (s) => `
                  <div style="background:#ffffff;border:1px solid rgba(17,17,17,0.1);border-radius:16px;padding:24px 22px;display:flex;flex-direction:column;gap:12px;">
                    <span style="font-family:ui-monospace,monospace;font-size:12px;font-weight:600;letter-spacing:0.08em;color:#d9911e;">[ ${s.n} ]</span>
                    <h3 style="margin:0;font-size:1.1rem;font-weight:600;color:#111111;line-height:1.3;">${s.title}</h3>
                    <p style="margin:0;font-size:13.5px;color:#5d5562;line-height:1.65;">${s.desc}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `;
        }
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
      if (howHeading && howHeading.parentElement && howHeading.dataset.hgUpgraded !== "1" && !howHeading.closest("[data-hg-upgraded='1'], [data-hg-how-page-upgraded='1']")) {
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

        container.innerHTML = renderLandingFlowHtml({
          kicker: "How it works",
          headline: flowHeadline,
          ctaHref: flowCtaHref,
          ctaLabel: flowCtaLabel,
          steps,
        });
        bindLandingFlowInteractions(container, root);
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

        const preComparisonLead = isTeachPage
          ? "Before you decide where to teach online, compare how HomeGuru stacks up on payout reliability, rate flexibility, and classroom tools — so you can focus on teaching instead of chasing students or payments."
          : "Choosing the right tutoring platform matters for your child's confidence and consistency. Before comparing features below, here is what actually separates 1-on-1 HomeGuru sessions from crowded batches and rigid annual subscriptions.";

        const preComparisonCards = isTeachPage
          ? [
              {
                num: "01",
                title: "Set your rate & schedule",
                desc: "Choose your own hourly fee and teach at hours that fit your routine, with zero commute.",
              },
              {
                num: "02",
                title: "Weekly on-time payouts",
                desc: "Track every completed session transparently and receive reliable weekly bank payouts.",
              },
              {
                num: "03",
                title: "All-in-one classroom",
                desc: "Teach with HD video, shared whiteboard, Guru AI, and dedicated tutor support built in.",
              },
            ]
          : [
              {
                num: "01",
                title: "1-on-1, never a batch",
                desc: "Every class is tailored to one student's pace — doubts are cleared immediately without peer pressure.",
              },
              {
                num: "02",
                title: "Free demo, zero lock-in",
                desc: "Take a free 30–45 minute trial class first, and pay hourly from ₹150+ without forced annual packs.",
              },
              {
                num: "03",
                title: "Verified mentors & parent clarity",
                desc: "Background-checked tutors, weekly progress updates, and counselor support whenever you need a change.",
              },
            ];

        container.innerHTML = `
          <div style="width:100vw;max-width:1320px;margin-left:50%;transform:translateX(-50%);padding:clamp(48px,7vw,88px) clamp(20px,4.5vw,64px);box-sizing:border-box;">
            <p style="margin:0 0 10px;font-size:11px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;color:#555;">Side-by-Side Comparison</p>
            <h2 style="margin:0 0 14px;font-weight:400;font-size:clamp(1.85rem,3.6vw,2.75rem);line-height:1.08;letter-spacing:-0.035em;color:#111111;">${headingTitle}</h2>
            <p style="margin:0 0 28px;max-width:720px;font-size:15.5px;line-height:1.68;color:#52525b;">${preComparisonLead}</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin-bottom:32px;">
              ${preComparisonCards
                .map(
                  (c) => `
                <div style="background:#f7f6f4;border:1px solid #e4e1dd;border-radius:14px;padding:22px 22px 24px;display:flex;flex-direction:column;gap:8px;">
                  <span style="font-size:11px;font-weight:600;letter-spacing:0.12em;color:#d9911e;">${c.num}</span>
                  <h3 style="margin:0;font-size:16px;font-weight:600;color:#111111;line-height:1.3;">${c.title}</h3>
                  <p style="margin:0;font-size:13.5px;line-height:1.6;color:#52525b;">${c.desc}</p>
                </div>
              `
                )
                .join("")}
            </div>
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

      // Clear any dark background / border / padding from the original mirrored container
      card.style.setProperty("background", "transparent", "important");
      card.style.setProperty("background-color", "transparent", "important");
      card.style.setProperty("border", "none", "important");
      card.style.setProperty("box-shadow", "none", "important");
      card.style.setProperty("padding", "0", "important");
      Array.from(card.classList).forEach((cls) => {
        if (/^bg-/.test(cls)) card.classList.remove(cls);
      });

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
