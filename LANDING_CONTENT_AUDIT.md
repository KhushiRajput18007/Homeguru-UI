# HomeGuru Landing Page — Content & Sequence Audit

Compared: **localhost (new build)** vs **homeguruworld.com (live)** vs **preply.com**.
Scope: content and section order only. The UI design stays as it is.

---

## 1. What the visitor sees today (local build)

| # | Section | Main message | Who it's for |
|---|---|---|---|
| 1 | Hero | "Learn [Maths/Guitar…] 1 on 1 With the Right Tutor." · Find your tutor / Become a tutor | All |
| 2 | Recognised by | DPIIT, iStart, AWS, NVIDIA | All |
| 3 | **Story** | "Why HomeGuru exists — every learner deserves a tutor who knows them…" | Brand |
| 4 | **Roof (tabs)** | Live Classes · Guru AI · Practice · Timetable · Focus | Student |
| 5 | **Flow** | How it works: Find tutor → Free demo → Live classes → Practise with Guru AI | Student |
| 6 | **Principles** | Verified one by one · Parents stay in the loop · Calm screens | Parent |
| 7 | Tutor | "Teach what you love, on your own terms." | **Tutor** |
| 8 | **What we provide** | Live Classes · Guru AI · Practice Labs · Timetable · Focus · Verified Tutors | Student |
| 9 | Testimonials | "Hear it from them, not us." 4.6/5 Google | All |
| 10 | FAQ | 6 questions (3 student, 3 tutor) | Mixed |
| 11 | Closing CTA | "Ready to find your perfect tutor?" | All |
| 12 | Footer | Links, SEO city/subject pages | All |

---

## 2. Repeated content 🔁

| Topic | Shown in | Times |
|---|---|---|
| **Live 1-on-1 classes** (HD video, whiteboard, no batch) | Roof tab 1 · Flow step 3 · What we provide #1 | **3×** |
| **Guru AI** (exam patterns, micro-quizzes, doubts) | Roof tab 2 · Flow step 4 · What we provide #2 | **3×** |
| **Practice / PYQs / Desmos** | Roof tab 3 · Flow step 4 · What we provide #3 | **3×** |
| **Timetable** | Roof tab 4 · What we provide #4 | 2× |
| **Focus timer** | Roof tab 5 · What we provide #5 | 2× |
| **Tutor verification** | Principles #1 · What we provide #6 · FAQ #2 | **3×** |
| **"10,000+ tutors"** | Flow step 1 · What we provide #6 | 2× |
| **Parents see progress** | Principles #2 · Flow step 4 | 2× |
| **"Become a tutor" CTA** | Header · Hero · Tutor section · Closing CTA | **4×** |

> [!IMPORTANT]
> **Roof + What we provide are the same section twice** (same 5 features, nearly identical sentences). Flow step 3 and 4 repeat them a third time. A visitor reads "HD video + shared whiteboard" three times before seeing a single review.

### Inconsistencies
- **The hero image is the *tutor* dashboard** (it shows "My Learners", "Wallet & Payouts" and "Session earnings ₹4,33,950"). The hero is aimed at students and parents, so a parent sees a tutor's earnings screen as the first visual. **Swap in the student dashboard** (the live site uses one).
- Rating: the live site says **4.9★ average**, but the testimonials say **4.6/5 on Google**. Use one figure (4.6 on Google is verifiable).
- Flow says "**switch tutors anytime**", which is a strong guarantee, but it's buried in step 2's small text.

---

## 3. What's missing (vs. the live site and Preply)

| Missing in local | Live site has it? | Preply has it? | Why it matters |
|---|---|---|---|
| **"What can you learn?" subject explorer** (Academic · Coding · Music · Languages · Exams) | ✅ | ✅ (category grid with tutor counts) | Your #1 promise is *everything from academics to non-academics*. Right now nothing on the page proves it except the rotating hero word. |
| **Stats bar** (10K+ tutors · 100+ subjects · 30K+ students · 3L+ hours) | ✅ | ✅ (directly under the hero) | Instant credibility in about 2 seconds |
| **Hero subtitle** ("for every age, every skill") | ✅ | ✅ | The hero currently has no supporting line |
| **"Loved by 30,000+ students" near the hero CTA** | ✅ | ✅ (4.8 App Store) | Social proof at the moment of decision |
| **Guarantee block** ("first demo free, switch tutor free") | ❌ | ✅ "Lessons you'll love. Guaranteed." | Removes risk, especially for parents paying |
| **Pricing signal** (₹500–2,000 / session) | in FAQ only | — | Indian parents look for price early. Put a hint near the CTA or in How it works. |

> [!TIP]
> These already exist in your codebase and are just unused: `PlaygroundShowcase.tsx` (the "What can you learn?" explorer) and `AboutSection.tsx` (the stats). No new UI is needed.

---

## 3b. Live site order (homeguruworld.com), for comparison

Header → Hero (+ subtitle, "Loved by 30,000+ students", dashboard + phone mockups) → Recognised & Partnered → **About + 5 stats** → **AI features ("Save hours, learn smarter")** → **What can you learn?** (5 tabs) → How it works (4 tabs) → Testimonials (8 videos + 6 reviews) → Become a tutor → FAQ → "Start Today" CTA → Footer + SEO directory.

- **What the live site does better:** proof (stats) and the subject explorer come early, and the tutor pitch appears only once before the FAQ.
- **Weaknesses the local build carries over:** the AI tools appear in both the "Save hours" section and How it works, and "Become a tutor" is in the hero.
- **Bug on the live mobile site:** at the top of the page (before scrolling), the hamburger icon is white on white and invisible.

---

## 4. How Preply orders its homepage

```mermaid
flowchart LR
  A["Hero: 1 promise + 1 CTA"] --> B["Stats bar"] --> C["Subjects grid"] --> D["How it works (3 steps)"] --> E["Guarantee"] --> F["Become a tutor"] --> G["For business"] --> H["SEO links + footer"]
```

Key takeaways:
1. **One audience at a time.** Everything belongs to the learner until the student journey is complete. Tutors get **one** dedicated block near the bottom, plus a nav link.
2. **Proof before features.** Stats come right under the hero, before any product talk.
3. **"Do they teach my thing?" is answered 2nd.** The subject grid comes before "how it works".
4. **How it works has only 3 steps** and is about the outcome ("Make progress every week"), not features.
5. **Risk-reversal right after the explanation** (the guarantee).
6. **The hero has a single primary CTA.** "Become a tutor" lives in the nav, not the hero.

---

## 5. Recommended sequence (same UI, reordered and de-duplicated)

Visitor logic: **What is it? → Can I trust it? → Do they teach my thing? → How does it work? → What do I get? → Is it safe for my child? → Proof → (Tutors) → Questions → Act**

| New # | Section (existing component) | Content change |
|---|---|---|
| 1 | **Hero** | Add subtitle: *"From board exams to guitar, coding to chess. 1-on-1 with verified tutors, for every age."* Primary CTA **Find your tutor**, secondary **Book a free demo**. Move "Become a tutor" to a small text link. Add "★ 4.6 on Google · 30,000+ students" under the CTAs. |
| 2 | **Recognised by + stats** (`RecognisedByStrip` + stats from `AboutSection`) | One trust band: 10K+ tutors · 100+ subjects · 30K+ students · 3L+ hours, plus partner logos |
| 3 | **What can you learn?** (`PlaygroundShowcase`, re-add) | Academic · Exams · Coding & AI · Music & Dance · Languages · Art · Fitness. This proves the diversity claim. |
| 4 | **How it works** (`FlowSection`) | Reduce to outcome steps with no feature repetition: **Find your tutor → Free demo, switch anytime → Learn live 1-on-1 → See progress every week**. Remove the Guru AI and whiteboard detail (Roof covers it). |
| 5 | **Everything under one roof** (`RoofSection`) | **The only** feature showcase: Live Classes, Guru AI, Practice, Timetable, Focus |
| 6 | **Why parents trust HomeGuru** (`WhatWeProvideSection` UI, new content) | Reuse the winding-ribbon UI for **differentiators, not features**: Verified one by one · Parents stay in the loop · Free demo, free switch · One tutor, one learning record · Pay per session, no lock-in · Safe & monitored sessions. This **absorbs Principles + Story**, so both can be removed. |
| 7 | **Testimonials** | Keep. Lead with a parent review and a student result ("94% in class 12"). Tutor reviews move into section 8. |
| 8 | **For tutors** (`TutorSection`) | The only tutor pitch on the page. Add numbers (₹ earnings range, weekly payouts, the one-time ₹599 listing fee made transparent) and 1 tutor testimonial (Kishan / Jigeesha). |
| 9 | **FAQ** | Student/parent questions first, then tutor questions. Add: *Is it safe for my child? · What if I don't like the tutor? · Which devices do I need? · Refund policy?* |
| 10 | **Closing CTA** | Keep. Add the guarantee line: "First demo free. Switch tutors anytime." |
| 11 | **Footer** | Keep (SEO links are good) |

**Removed:** `StorySection` (move the manifesto to the About page) and `PrinciplesSection` (merged into #6).
**Result:** 12 sections become 11, every feature is described **once**, and the tutor pitch appears **once**.

---

## 6. Weaknesses by visitor type

| Visitor | Today they… | After the fix |
|---|---|---|
| **Student** | Read features three times; can't see whether their subject (e.g. guitar, IELTS) is offered | Sees their subject in section 3, the journey in section 4, the tools in section 5 |
| **Parent** | Safety info is split across Principles, What we provide and FAQ; no guarantee; price hidden | One "Why parents trust us" block, a guarantee and a price hint |
| **Tutor** | Pitched in the hero, mid-page and closing CTA, with no earnings numbers | One focused block with real numbers, plus the nav link |
