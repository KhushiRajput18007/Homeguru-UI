import React from "react";

const MORE_CITIES = [
  { slug: "nagpur", name: "Nagpur" },
  { slug: "visakhapatnam", name: "Visakhapatnam" },
  { slug: "coimbatore", name: "Coimbatore" },
  { slug: "vadodara", name: "Vadodara" },
  { slug: "varanasi", name: "Varanasi" },
  { slug: "agra", name: "Agra" },
  { slug: "meerut", name: "Meerut" },
  { slug: "kanpur", name: "Kanpur" },
  { slug: "bhubaneswar", name: "Bhubaneswar" },
  { slug: "guwahati", name: "Guwahati" },
  { slug: "ranchi", name: "Ranchi" },
  { slug: "udaipur", name: "Udaipur" },
  { slug: "nashik", name: "Nashik" },
  { slug: "mysore", name: "Mysore" },
  { slug: "madurai", name: "Madurai" },
  { slug: "ludhiana", name: "Ludhiana" },
  { slug: "amritsar", name: "Amritsar" },
  { slug: "gwalior", name: "Gwalior" },
  { slug: "raipur", name: "Raipur" },
  { slug: "vijayawada", name: "Vijayawada" },
  { slug: "allahabad", name: "Allahabad" },
];

export default function FooterNew() {
  return (
    <footer className="fn-root">
      <style>{`
        .fn-root { background: #fff; border-top: 1px solid #e4e1dd; font-family: Matter, sans-serif; }
        .fn-wrap { max-width: 1280px; margin: 0 auto; padding: 48px 24px 0; }
        .fn-main { display: grid; grid-template-columns: 240px repeat(4, 1fr); gap: 40px; padding-bottom: 40px; border-bottom: 1px solid #e4e1dd; }
        @media(max-width:1024px) { .fn-main { grid-template-columns: repeat(3, 1fr); } .fn-brand { grid-column: 1/-1; } }
        @media(max-width:640px) { .fn-main { grid-template-columns: repeat(2, 1fr); gap: 28px; } }
        @media(max-width:400px) { .fn-main { grid-template-columns: 1fr; } }
        .fn-col-title { font-size: 11px; font-weight: 700; color: #1a1a1a; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 12px; }
        .fn-link { font-size: 13px; color: #666; text-decoration: none; line-height: 1.5; display: block; margin-bottom: 7px; }
        .fn-link:hover { color: #f47523; }
        .fn-badges { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; padding: 24px 0; }
        .fn-bottom { display: flex; justify-content: space-between; align-items: center; padding: 16px 0 28px; flex-wrap: wrap; gap: 10px; border-top: 1px solid #e4e1dd; }
        .fn-copy { font-size: 12px; color: #bbb; }
        .fn-bottom-links { display: flex; gap: 16px; flex-wrap: wrap; }
        .fn-bottom-link { font-size: 12px; color: #bbb; text-decoration: none; }
        .fn-bottom-link:hover { color: #555; }
        .fn-seo { border-top: 1px solid #e4e1dd; padding: 48px 24px; }
        .fn-seo-inner { max-width: 1280px; margin: 0 auto; }
        .fn-seo-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 28px; margin-bottom: 36px; }
        @media(max-width:1024px) { .fn-seo-grid { grid-template-columns: repeat(3, 1fr); } }
        @media(max-width:640px) { .fn-seo-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; } }
        .fn-seo-link { font-size: 12px; color: #666; text-decoration: none; line-height: 1.5; display: block; margin-bottom: 6px; }
        .fn-seo-link:hover { color: #f47523; }
        .fn-pills { display: flex; flex-wrap: wrap; gap: 7px; }
        .fn-pill { font-size: 11px; color: #555; background: #F7F7F7; border: 1px solid #E8E8E8; padding: 4px 11px; border-radius: 999px; text-decoration: none; white-space: nowrap; }
        .fn-pill:hover { color: #f47523; border-color: #f47523; }
        .fn-social { display: flex; gap: 8px; }
        .fn-social-btn { width: 32px; height: 32px; border-radius: 8px; border: 1px solid #e4e1dd; display: flex; align-items: center; justify-content: center; text-decoration: none; transition: border-color 0.15s; }
        .fn-social-btn:hover { border-color: #f47523; }
      `}</style>

      <div className="fn-wrap">
        <div className="fn-main">
          <div className="fn-brand">
            <a href="/" style={{ display: "inline-block", marginBottom: 14 }}>
              <img src="/logo.webp" alt="HomeGuru" style={{ height: 28, width: "auto" }} />
            </a>
            <p
              style={{
                fontSize: 13,
                color: "#888",
                lineHeight: 1.75,
                margin: "0 0 14px",
                maxWidth: 260,
              }}
            >
              India&apos;s #1 one-on-one online tutoring platform. 10,000+ verified tutors across
              100+ subjects.
            </p>
            <a href="tel:+919001990019" className="fn-link" style={{ color: "#888" }}>
              +91 90019 90019
            </a>
            <a href="mailto:support@homeguruworld.com" className="fn-link" style={{ color: "#888" }}>
              support@homeguruworld.com
            </a>
            <p style={{ fontSize: 12, color: "#aaa", lineHeight: 1.7, margin: "0 0 16px" }}>
              Jodhpur, Rajasthan 342011
            </p>
            <div className="fn-social">
              <a
                href="https://www.linkedin.com/company/homeguruworld/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="fn-social-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#999">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </a>
              <a
                href="https://x.com/HomeGuruWorld"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="fn-social-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#999">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/homeguruworld/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="fn-social-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#999">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@homeguruworld"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="fn-social-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#999">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.546 12 3.546 12 3.546s-7.505 0-9.377.504A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.504 9.376.504 9.376.504s7.505 0 9.377-.504a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="fn-col-title">For Students</p>
            <a href="/find-tutor" className="fn-link">Find a Tutor</a>
            <a href="/free-demo" className="fn-link">Book Free Demo</a>
            <a href="/how-it-works" className="fn-link">How It Works</a>
            <a href="/pricing" className="fn-link">Pricing</a>
            <a href="/reviews" className="fn-link">Reviews</a>
            <a href="/exams" className="fn-link">Exam Prep</a>
            <a href="/focus-timer" className="fn-link">Focus Timer</a>
            <a href="/study-timetable" className="fn-link">Study Timetable</a>
            <a href="/blogs" className="fn-link">Blog</a>
            <a href="/student-signup" className="fn-link">Student Signup</a>
          </div>

          <div>
            <p className="fn-col-title">For Tutors</p>
            <a href="/become-a-tutor" className="fn-link">Become a Tutor</a>
            <a href="https://app.homeguruworld.com" className="fn-link">Tutor Dashboard</a>
            <a href="/teach-mathematics-online" className="fn-link">Teach Maths Online</a>
            <a href="/teach-physics-online" className="fn-link">Teach Physics Online</a>
            <a href="/teach-english-online" className="fn-link">Teach English Online</a>
            <a href="/teach-chemistry-online" className="fn-link">Teach Chemistry Online</a>
            <a href="/teach-computer-science-online" className="fn-link">Teach Coding Online</a>
          </div>

          <div>
            <p className="fn-col-title">Company</p>
            <a href="/about-us" className="fn-link">About Us</a>
            <a href="/careers" className="fn-link">Careers</a>
            <a href="/contact" className="fn-link">Contact</a>
            <a href="/support" className="fn-link">Support</a>
            <a href="/homeguru-vs-vedantu" className="fn-link">vs Vedantu</a>
            <a href="/homeguru-vs-preply" className="fn-link">vs Preply</a>
            <a href="/homeguru-vs-unacademy" className="fn-link">vs Unacademy</a>
          </div>

          <div>
            <p className="fn-col-title">Legal</p>
            <a href="/terms-of-use" className="fn-link">Terms of Use</a>
            <a href="/privacy-policy" className="fn-link">Privacy Policy</a>
            <a href="/refund-policy" className="fn-link">Refund Policy</a>
            <a href="/learner-policy" className="fn-link">Learner Policy</a>
            <a href="/tutor-agreement" className="fn-link">Tutor Agreement</a>
          </div>
        </div>

        <div className="fn-badges">
          <a href="https://www.startupindia.gov.in/" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async"
              src="/dpiitstartupindia.png"
              alt="DPIIT Recognised Startup"
              style={{ height: 44, width: "auto", opacity: 0.55 }}
            />
          </a>
          <a href="https://istart.rajasthan.gov.in/" target="_blank" rel="noopener noreferrer">
            <img
              src="/istart_logo.png"
              alt="iStart Rajasthan"
              style={{ height: 36, width: "auto", opacity: 0.55 }}
            />
          </a>
          <a href="https://aws.amazon.com/startups/" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async"
              src="https://cdn.prod.website-files.com/6094875660e7caf817a85eb9/699318644845d93bb8086cad_5luo0onxm97j1kd6wuta4c8n3m3t.png"
              alt="AWS Startups"
              style={{ height: 28, width: "auto", opacity: 0.55 }}
            />
          </a>
          <a href="https://www.nvidia.com/en-us/startups/" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async"
              src="/nvidiainception.png"
              alt="NVIDIA Inception"
              style={{ height: 44, width: "auto", opacity: 0.55 }}
            />
          </a>
        </div>

        <div className="fn-bottom">
          <span className="fn-copy">© 2026 HomeGuru (I) Pvt Ltd. All rights reserved.</span>
          <div className="fn-bottom-links">
            <a href="/privacy-policy" className="fn-bottom-link">Privacy Policy</a>
            <a href="/terms-of-use" className="fn-bottom-link">Terms of Use</a>
            <a href="/refund-policy" className="fn-bottom-link">Refund Policy</a>
          </div>
        </div>
      </div>

      <div className="fn-seo">
        <div className="fn-seo-inner">
          <div className="fn-seo-grid">
            <div>
              <p className="fn-col-title">Popular Subjects</p>
              <a href="/subjects/mathematics" className="fn-seo-link">Mathematics Tutors</a>
              <a href="/subjects/physics" className="fn-seo-link">Physics Tutors</a>
              <a href="/subjects/chemistry" className="fn-seo-link">Chemistry Tutors</a>
              <a href="/subjects/biology" className="fn-seo-link">Biology Tutors</a>
              <a href="/subjects/english" className="fn-seo-link">English Tutors</a>
              <a href="/subjects/science" className="fn-seo-link">Science Tutors</a>
              <a href="/subjects/accountancy" className="fn-seo-link">Accountancy Tutors</a>
              <a href="/subjects/economics" className="fn-seo-link">Economics Tutors</a>
              <a href="/subjects/computer-science" className="fn-seo-link">Computer Science Tutors</a>
              <a href="/subjects/hindi" className="fn-seo-link">Hindi Tutors</a>
              <a href="/subjects/french" className="fn-seo-link">French Tutors</a>
              <a href="/subjects/sanskrit" className="fn-seo-link">Sanskrit Tutors</a>
            </div>

            <div>
              <p className="fn-col-title">Maths by City</p>
              <a href="/mathematics-tutor-in-delhi" className="fn-seo-link">Maths Tutor in Delhi</a>
              <a href="/mathematics-tutor-in-mumbai" className="fn-seo-link">Maths Tutor in Mumbai</a>
              <a href="/mathematics-tutor-in-bangalore" className="fn-seo-link">Maths Tutor in Bangalore</a>
              <a href="/mathematics-tutor-in-hyderabad" className="fn-seo-link">Maths Tutor in Hyderabad</a>
              <a href="/mathematics-tutor-in-chennai" className="fn-seo-link">Maths Tutor in Chennai</a>
              <a href="/mathematics-tutor-in-kolkata" className="fn-seo-link">Maths Tutor in Kolkata</a>
              <a href="/mathematics-tutor-in-pune" className="fn-seo-link">Maths Tutor in Pune</a>
              <a href="/mathematics-tutor-in-jaipur" className="fn-seo-link">Maths Tutor in Jaipur</a>
              <a href="/mathematics-tutor-in-lucknow" className="fn-seo-link">Maths Tutor in Lucknow</a>
              <a href="/mathematics-tutor-in-noida" className="fn-seo-link">Maths Tutor in Noida</a>
              <a href="/mathematics-tutor-in-chandigarh" className="fn-seo-link">Maths Tutor in Chandigarh</a>
              <a href="/mathematics-tutor-in-dehradun" className="fn-seo-link">Maths Tutor in Dehradun</a>
            </div>

            <div>
              <p className="fn-col-title">Physics &amp; English</p>
              <a href="/physics-tutor-in-delhi" className="fn-seo-link">Physics Tutor in Delhi</a>
              <a href="/physics-tutor-in-mumbai" className="fn-seo-link">Physics Tutor in Mumbai</a>
              <a href="/physics-tutor-in-bangalore" className="fn-seo-link">Physics Tutor in Bangalore</a>
              <a href="/physics-tutor-in-hyderabad" className="fn-seo-link">Physics Tutor in Hyderabad</a>
              <a href="/physics-tutor-in-chennai" className="fn-seo-link">Physics Tutor in Chennai</a>
              <a href="/english-tutor-in-delhi" className="fn-seo-link">English Tutor in Delhi</a>
              <a href="/english-tutor-in-mumbai" className="fn-seo-link">English Tutor in Mumbai</a>
              <a href="/english-tutor-in-bangalore" className="fn-seo-link">English Tutor in Bangalore</a>
              <a href="/english-tutor-in-hyderabad" className="fn-seo-link">English Tutor in Hyderabad</a>
              <a href="/english-tutor-in-chennai" className="fn-seo-link">English Tutor in Chennai</a>
              <a href="/english-tutor-in-noida" className="fn-seo-link">English Tutor in Noida</a>
              <a href="/english-tutor-in-gurgaon" className="fn-seo-link">English Tutor in Gurgaon</a>
            </div>

            <div>
              <p className="fn-col-title">By State</p>
              <a href="/mathematics-tutor-in-rajasthan" className="fn-seo-link">Tutors in Rajasthan</a>
              <a href="/mathematics-tutor-in-maharashtra" className="fn-seo-link">Tutors in Maharashtra</a>
              <a href="/mathematics-tutor-in-karnataka" className="fn-seo-link">Tutors in Karnataka</a>
              <a href="/mathematics-tutor-in-tamil-nadu" className="fn-seo-link">Tutors in Tamil Nadu</a>
              <a href="/mathematics-tutor-in-uttar-pradesh" className="fn-seo-link">Tutors in Uttar Pradesh</a>
              <a href="/mathematics-tutor-in-gujarat" className="fn-seo-link">Tutors in Gujarat</a>
              <a href="/mathematics-tutor-in-west-bengal" className="fn-seo-link">Tutors in West Bengal</a>
              <a href="/mathematics-tutor-in-delhi" className="fn-seo-link">Tutors in Delhi</a>
              <a href="/mathematics-tutor-in-punjab" className="fn-seo-link">Tutors in Punjab</a>
              <a href="/mathematics-tutor-in-kerala" className="fn-seo-link">Tutors in Kerala</a>
              <a href="/mathematics-tutor-in-bihar" className="fn-seo-link">Tutors in Bihar</a>
              <a href="/mathematics-tutor-in-telangana" className="fn-seo-link">Tutors in Telangana</a>
            </div>

            <div>
              <p className="fn-col-title">By Board &amp; Class</p>
              <a href="/cbse-mathematics-tutor" className="fn-seo-link">CBSE Maths Tutor</a>
              <a href="/cbse-physics-tutor" className="fn-seo-link">CBSE Physics Tutor</a>
              <a href="/icse-mathematics-tutor" className="fn-seo-link">ICSE Maths Tutor</a>
              <a href="/ib-mathematics-tutor" className="fn-seo-link">IB Maths Tutor</a>
              <a href="/igcse-mathematics-tutor" className="fn-seo-link">IGCSE Maths Tutor</a>
              <a href="/class-10-mathematics-tutor" className="fn-seo-link">Class 10 Maths Tutor</a>
              <a href="/class-12-mathematics-tutor" className="fn-seo-link">Class 12 Maths Tutor</a>
              <a href="/class-10-science-tutor" className="fn-seo-link">Class 10 Science Tutor</a>
              <a href="/class-11-physics-tutor" className="fn-seo-link">Class 11 Physics Tutor</a>
              <a href="/class-12-physics-tutor" className="fn-seo-link">Class 12 Physics Tutor</a>
            </div>

            <div>
              <p className="fn-col-title">Online &amp; Exams</p>
              <a href="/online-tuition-mathematics" className="fn-seo-link">Online Maths Tuition</a>
              <a href="/online-tuition-physics" className="fn-seo-link">Online Physics Tuition</a>
              <a href="/online-tuition-english" className="fn-seo-link">Online English Tuition</a>
              <a href="/exam/jee-preparation-mathematics" className="fn-seo-link">JEE Maths Prep</a>
              <a href="/exam/jee-preparation-physics" className="fn-seo-link">JEE Physics Prep</a>
              <a href="/exam/neet-preparation-biology" className="fn-seo-link">NEET Biology Prep</a>
              <a href="/exam/ielts-preparation-english" className="fn-seo-link">IELTS English Tutor</a>
              <a href="/mathematics-tutor-in-uae" className="fn-seo-link">Maths Tutor UAE</a>
              <a href="/mathematics-tutor-in-uk" className="fn-seo-link">Maths Tutor UK</a>
              <a href="/mathematics-tutor-in-usa" className="fn-seo-link">Maths Tutor USA</a>
            </div>
          </div>

          <p className="fn-col-title">Tutors in More Cities</p>
          <div className="fn-pills">
            {MORE_CITIES.map((city) => (
              <a
                key={city.slug}
                href={`/mathematics-tutor-in-${city.slug}`}
                className="fn-pill"
              >
                Tutors in {city.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
