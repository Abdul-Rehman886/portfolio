import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Work", "About", "Skills", "Contact"];

const PROJECTS = [
  {
    id: 1,
    title: "Pulse Dashboard",
    tag: "Product Design",
    year: "2024",
    desc: "Real-time analytics platform for SaaS teams. Designed the end-to-end experience, from data ingestion flows to customizable widget grids.",
    accent: "#00D9FF",
    num: "01",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    id: 2,
    title: "Meridian App",
    tag: "Mobile · React Native",
    year: "2024",
    desc: "Location-aware travel companion that surfaces hyper-local context using on-device ML and minimal permissions.",
    accent: "#FF006E",
    num: "02",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
  },
  {
    id: 3,
    title: "Orb Design System",
    tag: "Design Systems",
    year: "2023",
    desc: "Component library and token architecture adopted across five product teams. Reduced design-to-dev handoff time by 60%.",
    accent: "#A78BFA",
    num: "03",
    img: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&q=80",
  },
];

const SKILLS = [
  { label: "React / Next.js", level: 95 },
  { label: "TypeScript", level: 88 },
  { label: "Node.js", level: 82 },
  { label: "UI / UX Design", level: 78 },
  { label: "GraphQL", level: 70 },
  { label: "Figma", level: 90 },
];

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

const FadeInUp = ({ children, delay = 0, style = {} }) => {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.8s ease-out ${delay}s, transform 0.8s ease-out ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("Work");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (formState.name && formState.email && formState.message) setSent(true);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const sections = ["work", "about", "skills", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const sectionName = NAV_LINKS.find(l => l.toLowerCase() === e.target.id);
            if (sectionName) setActiveSection(sectionName);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "linear-gradient(135deg, #0F172A 0%, #1a1f3a 50%, #0d1b2a 100%)", minHeight: "100vh", color: "#E0E7FF", overflowX: "hidden", position: "relative" }}>
      {/* Animated background gradient orbs */}
      <div style={{ position: "fixed", top: "-50%", right: "-10%", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(0, 217, 255, 0.1) 0%, transparent 70%)", borderRadius: "50%", zIndex: 0, pointerEvents: "none", animation: "float 20s ease-in-out infinite" }} />
      <div style={{ position: "fixed", bottom: "-20%", left: "-5%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)", borderRadius: "50%", zIndex: 0, pointerEvents: "none", animation: "float 25s ease-in-out infinite reverse" }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&family=DM+Serif+Display:ital@0;1&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0F172A; }
        ::-webkit-scrollbar-thumb { background: #00D9FF; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #A855F7; }
        
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(30px); } }
        @keyframes glow { 0%, 100% { text-shadow: 0 0 20px rgba(0, 217, 255, 0.5); } 50% { text-shadow: 0 0 30px rgba(0, 217, 255, 0.8); } }
        @keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 0px rgba(0, 217, 255, 0.4); } 50% { box-shadow: 0 0 20px rgba(0, 217, 255, 0.6); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        
        .nav-link { cursor: pointer; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: #A0AEC0; transition: all 0.3s ease; font-weight: 500; position: relative; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: linear-gradient(90deg, #00D9FF, #A855F7); transition: width 0.3s ease; }
        .nav-link:hover { color: #00D9FF; }
        .nav-link:hover::after { width: 100%; }
        .nav-link.active { color: #00D9FF; }
        .nav-link.active::after { width: 100%; }
        
        .proj-card { cursor: pointer; border-radius: 16px; overflow: hidden; background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(0, 217, 255, 0.2); transition: all 0.4s cubic-bezier(0.34, 1.4, 0.64, 1); position: relative; display: flex; flex-direction: column; height: 100%; backdrop-filter: blur(10px); }
        .proj-card::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at top right, rgba(0, 217, 255, 0.1), transparent 70%); opacity: 0; transition: opacity 0.4s ease; pointer-events: none; }
        .proj-card:hover { transform: translateY(-12px); border-color: rgba(0, 217, 255, 0.5); box-shadow: 0 20px 60px rgba(0, 217, 255, 0.15); }
        .proj-card:hover::before { opacity: 1; }
        
        .proj-card img { width: 100%; height: 240px; object-fit: cover; display: block; transition: transform 0.6s cubic-bezier(0.34, 1.4, 0.64, 1); }
        .proj-card:hover img { transform: scale(1.08); }
        
        .cta-btn { background: linear-gradient(135deg, #00D9FF 0%, #A855F7 100%); color: #0F172A; border: none; padding: 14px 32px; border-radius: 12px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; letter-spacing: 0.05em; cursor: pointer; transition: all 0.3s ease; position: relative; overflow: hidden; text-transform: uppercase; }
        .cta-btn::before { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent); transform: translateX(-100%); transition: transform 0.6s ease; }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0, 217, 255, 0.4); }
        .cta-btn:hover::before { transform: translateX(100%); }
        .cta-btn:active { transform: scale(0.97); }
        
        .outline-btn { background: transparent; border: 1.5px solid #00D9FF; color: #00D9FF; padding: 14px 32px; border-radius: 12px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; letter-spacing: 0.05em; cursor: pointer; transition: all 0.3s ease; text-transform: uppercase; }
        .outline-btn:hover { background: rgba(0, 217, 255, 0.1); transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0, 217, 255, 0.2); }
        
        .input-field { width: 100%; background: rgba(30, 41, 59, 0.8); border: 1.5px solid rgba(0, 217, 255, 0.3); border-radius: 12px; padding: 14px 16px; font-family: 'DM Sans', sans-serif; font-size: 14px; color: #E0E7FF; outline: none; transition: all 0.3s ease; backdrop-filter: blur(10px); }
        .input-field:focus { background: rgba(30, 41, 59, 0.95); border-color: #00D9FF; box-shadow: 0 0 20px rgba(0, 217, 255, 0.2); }
        .input-field::placeholder { color: #64748B; }
        
        .tag-pill { display: inline-block; background: rgba(0, 217, 255, 0.15); border: 1px solid rgba(0, 217, 255, 0.3); border-radius: 100px; padding: 6px 14px; font-size: 12px; letter-spacing: 0.04em; font-weight: 600; color: #00D9FF; }
        
        .skill-bar-fill { transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1); background: linear-gradient(90deg, #00D9FF, #A855F7); }
        
        .divider { height: 1px; background: linear-gradient(to right, transparent, rgba(0, 217, 255, 0.2) 30%, rgba(0, 217, 255, 0.2) 70%, transparent); }
        
        @media (max-width: 1024px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .hero-img-col { display: none !important; }
          .projects-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 16px !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          h1 { font-size: 56px !important; }
          h2 { font-size: 40px !important; }
          p { font-size: 15px !important; }
          .nav-links { gap: 16px !important; }
        }
        
        @media (max-width: 768px) {
          nav { padding: 16px 4% !important; }
          .cta-btn, .outline-btn { padding: 12px 24px; font-size: 13px; }
          .stat-cards { grid-template-columns: repeat(3, 1fr) !important; gap: 12px !important; }
          .hero-grid { padding: 0 4% !important; }
          h1 { font-size: 48px !important; }
          h2 { font-size: 36px !important; }
          h3 { font-size: 20px !important; }
          section { padding: 60px 4% !important; }
        }
        
        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr !important; }
          .nav-links { gap: 8px !important; flex-wrap: wrap; justify-content: center; }
          .stat-cards { grid-template-columns: repeat(2, 1fr) !important; gap: 8px !important; }
          .stat-cards > div { padding: 16px !important; }
          h1 { font-size: 40px !important; line-height: 1.2; margin-bottom: 24px !important; }
          h2 { font-size: 28px !important; }
          h3 { font-size: 18px !important; }
          p { font-size: 14px !important; }
          .contact-grid { gap: 40px !important; }
          .hero-grid { padding: 0 4% !important; gap: 30px !important; min-height: auto !important; padding-top: 80px !important; }
          section { padding: 50px 4% !important; }
          .cta-btn, .outline-btn { padding: 12px 20px; font-size: 12px; }
          .tag-pill { padding: 5px 12px; font-size: 11px; }
        }
        
        @media (max-width: 480px) {
          nav { padding: 12px 3% !important; }
          h1 { font-size: 32px !important; }
          h2 { font-size: 24px !important; }
          .stat-cards { grid-template-columns: 1fr !important; }
          .nav-links { gap: 6px !important; }
          section { padding: 40px 3% !important; }
          .cta-btn, .outline-btn { width: 100%; padding: 12px 16px; }
          .contact-grid { gap: 30px !important; }
        }
      `}</style>

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* NAV */}
        <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 5%", background: "rgba(15, 23, 42, 0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0, 217, 255, 0.1)" }}>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", letterSpacing: "-0.02em", background: "linear-gradient(135deg, #00D9FF, #A855F7)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Alex <em>Carter</em>
          </span>
          <div className="nav-links" style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            {NAV_LINKS.map((l) => (
              <span key={l} className={`nav-link${activeSection === l ? " active" : ""}`} onClick={() => scrollTo(l.toLowerCase())} style={{ fontWeight: activeSection === l ? "600" : "500" }}>
                {l}
              </span>
            ))}
            <button className="cta-btn" style={{ padding: "10px 24px", fontSize: "12px" }} onClick={() => scrollTo("contact")}>
              Hire me
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section style={{ paddingTop: "100px", paddingBottom: "80px" }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center", padding: "0 5%", maxWidth: "1400px", margin: "0 auto" }}>
            {/* Left: text */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ opacity: 0, animation: "fadeUp 0.8s ease 0.1s forwards" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "36px", flexWrap: "wrap" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "linear-gradient(135deg, rgba(0, 217, 255, 0.2), rgba(168, 85, 247, 0.2))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", border: "1px solid rgba(0, 217, 255, 0.3)", flexShrink: 0 }}>✦</div>
                  <span style={{ fontSize: "12px", color: "#00D9FF", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: "600" }}>
                    Full-Stack Developer &amp; Designer · Available for work
                  </span>
                </div>
              </div>

              <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 8vw, 72px)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "400", marginBottom: "32px", opacity: 0, animation: "fadeUp 0.9s ease 0.25s forwards", color: "#E0E7FF" }}>
                Design that<br />
                <span style={{ background: "linear-gradient(135deg, #00D9FF, #A855F7)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>moves people</span>
              </h1>

              <p style={{ fontSize: "clamp(14px, 2vw, 16px)", lineHeight: "1.8", color: "#CBD5E1", maxWidth: "500px", marginBottom: "40px", opacity: 0, animation: "fadeUp 0.9s ease 0.4s forwards" }}>
                I craft beautiful, high-performing digital products that bridge the gap between stunning design and robust engineering. Let's build something extraordinary.
              </p>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", opacity: 0, animation: "fadeUp 0.9s ease 0.55s forwards" }}>
                <button className="cta-btn" onClick={() => scrollTo("work")}>View my work ↓</button>
                <button className="outline-btn" onClick={() => scrollTo("contact")}>Get in touch</button>
              </div>

              {/* Stat row */}
              <div className="stat-cards" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "64px", opacity: 0, animation: "fadeUp 0.9s ease 0.7s forwards" }}>
                {[["5+", "Years exp."], ["30+", "Projects"], ["100%", "Satisfaction"]].map(([num, label]) => (
                  <div key={label} style={{ padding: "20px", background: "rgba(0, 217, 255, 0.05)", border: "1px solid rgba(0, 217, 255, 0.2)", borderRadius: "12px", backdropFilter: "blur(10px)" }}>
                    <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(28px, 5vw, 36px)", lineHeight: 1, background: "linear-gradient(135deg, #00D9FF, #A855F7)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{num}</div>
                    <div style={{ fontSize: "12px", color: "#94A3B8", letterSpacing: "0.05em", textTransform: "uppercase", marginTop: "8px" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: image */}
            <div className="hero-img-col" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ borderRadius: "16px", overflow: "hidden", aspectRatio: "1", position: "relative", border: "1px solid rgba(0, 217, 255, 0.2)", background: "linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(168, 85, 247, 0.1))" }}>
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&q=85"
                  alt="Developer at work"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0, 217, 255, 0.1), transparent)" }} />
              </div>
              
              {/* Floating card */}
              <div style={{ position: "absolute", bottom: "-20px", right: "-20px", background: "linear-gradient(135deg, #00D9FF, #A855F7)", borderRadius: "16px", padding: "24px", maxWidth: "280px", boxShadow: "0 25px 60px rgba(0, 217, 255, 0.3)", animation: "float 6s ease-in-out infinite" }}>
                <div style={{ fontSize: "11px", color: "rgba(15, 23, 42, 0.8)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px", fontWeight: "600" }}>Currently building</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", color: "#0F172A", marginBottom: "4px" }}>Pulse Dashboard 2.0</div>
                <div style={{ fontSize: "13px", color: "rgba(15, 23, 42, 0.85)" }}>React · TypeScript · D3</div>
              </div>
            </div>
          </div>
        </section>

        <div className="divider" style={{ margin: "100px 0" }} />

        {/* WORK */}
        <section id="work" style={{ padding: "100px 5%", maxWidth: "1400px", margin: "0 auto" }}>
          <FadeInUp>
            <div style={{ marginBottom: "60px" }}>
              <p style={{ fontSize: "12px", color: "#00D9FF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px", fontWeight: "600" }}>Featured Projects</p>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "48px", fontWeight: "400", letterSpacing: "-0.02em", color: "#E0E7FF" }}>Recent work</h2>
            </div>
          </FadeInUp>

          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {PROJECTS.map((p, i) => (
              <FadeInUp key={p.id} delay={i * 0.15}>
                <div className="proj-card">
                  <div style={{ overflow: "hidden", flex: 1 }}>
                    <img src={p.img} alt={p.title} style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }} />
                  </div>
                  <div style={{ padding: "28px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                      <div className="tag-pill">{p.tag}</div>
                      <span style={{ fontSize: "13px", color: p.accent, fontFamily: "'DM Serif Display', serif", fontWeight: "700" }}>{p.num}</span>
                    </div>
                    <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "28px", fontWeight: "400", marginBottom: "12px", color: "#E0E7FF" }}>{p.title}</h3>
                    <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#CBD5E1", marginBottom: "20px", flex: 1 }}>{p.desc}</p>
                    <span style={{ fontSize: "13px", color: p.accent, fontWeight: "600", letterSpacing: "0.02em", cursor: "pointer", transition: "all 0.3s ease" }}>
                      View case study →
                    </span>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </section>

        <div className="divider" style={{ margin: "100px 0" }} />

        {/* ABOUT */}
        <section id="about" style={{ padding: "100px 5%", maxWidth: "1400px", margin: "0 auto" }}>
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
            <FadeInUp>
              <div style={{ borderRadius: "16px", overflow: "hidden", aspectRatio: "1", position: "relative", border: "1px solid rgba(0, 217, 255, 0.2)", background: "linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(168, 85, 247, 0.1))" }}>
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85"
                  alt="Alex Carter"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0, 217, 255, 0.1), transparent)" }} />
                
                <div style={{ position: "absolute", bottom: "24px", left: "24px", background: "rgba(15, 23, 42, 0.9)", backdropFilter: "blur(20px)", borderRadius: "12px", padding: "16px 20px", border: "1px solid rgba(0, 217, 255, 0.2)" }}>
                  <div style={{ fontSize: "11px", color: "#00D9FF", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: "600" }}>Based in</div>
                  <div style={{ fontWeight: "600", fontSize: "16px", marginTop: "4px", color: "#E0E7FF" }}>San Francisco, CA</div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <div>
                <p style={{ fontSize: "12px", color: "#00D9FF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px", fontWeight: "600" }}>About me</p>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "48px", fontWeight: "400", letterSpacing: "-0.02em", marginBottom: "28px", lineHeight: "1.2", color: "#E0E7FF" }}>
                  I build digital<br /><span style={{ background: "linear-gradient(135deg, #00D9FF, #A855F7)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>products at scale</span>
                </h2>
                <p style={{ fontSize: "15px", lineHeight: "1.8", color: "#CBD5E1", marginBottom: "20px" }}>
                  Hey, I'm Alex — a full-stack developer and product designer with five years of experience helping startups and scale-ups ship digital products that people love. I'm passionate about the intersection of beautiful design and solid engineering.
                </p>
                <p style={{ fontSize: "15px", lineHeight: "1.8", color: "#CBD5E1", marginBottom: "36px" }}>
                  I obsess over the details: the micro-interaction that delights, the API that scales, the design system that adapts. Every pixel and every function matters when you're building products that last.
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {["React", "TypeScript", "Figma", "Node.js", "PostgreSQL"].map((t) => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>

        <div className="divider" style={{ margin: "100px 0" }} />

        {/* SKILLS */}
        <section id="skills" style={{ padding: "100px 5%", maxWidth: "1400px", margin: "0 auto" }}>
          <FadeInUp>
            <p style={{ fontSize: "12px", color: "#00D9FF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px", fontWeight: "600" }}>Expertise</p>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "48px", fontWeight: "400", letterSpacing: "-0.02em", marginBottom: "60px", color: "#E0E7FF" }}>Skills &amp; tools</h2>
          </FadeInUp>

          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0 60px", maxWidth: "900px" }}>
            {SKILLS.map((s, i) => (
              <FadeInUp key={s.label} delay={i * 0.08}>
                <SkillBar skill={s} />
              </FadeInUp>
            ))}
          </div>
        </section>

        <div className="divider" style={{ margin: "100px 0" }} />

        {/* CONTACT */}
        <section id="contact" style={{ padding: "100px 5% 120px", maxWidth: "1400px", margin: "0 auto" }}>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}>
            <FadeInUp>
              <div>
                <p style={{ fontSize: "12px", color: "#00D9FF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px", fontWeight: "600" }}>Get in touch</p>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "48px", fontWeight: "400", letterSpacing: "-0.02em", lineHeight: "1.2", marginBottom: "28px", color: "#E0E7FF" }}>
                  Let's create<br /><span style={{ background: "linear-gradient(135deg, #00D9FF, #A855F7)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>something amazing</span>
                </h2>
                <p style={{ fontSize: "15px", lineHeight: "1.8", color: "#CBD5E1", marginBottom: "40px" }}>
                  I'm always excited to discuss new ideas, collaborate on innovative projects, or explore opportunities. Reach out and let's talk!
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  {[["✉", "alex@example.com"], ["🔗", "linkedin.com/in/alexcarter"], ["🐙", "github.com/alexcarter"]].map(([icon, val]) => (
                    <div key={val} style={{ display: "flex", alignItems: "center", gap: "14px", cursor: "pointer", transition: "all 0.3s ease", padding: "8px 12px", borderRadius: "8px" }} onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0, 217, 255, 0.1)"} onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                      <span style={{ fontSize: "18px" }}>{icon}</span>
                      <span style={{ fontSize: "14px", color: "#CBD5E1" }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              {sent ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", gap: "20px", padding: "40px", background: "rgba(0, 217, 255, 0.05)", border: "1px solid rgba(0, 217, 255, 0.2)", borderRadius: "16px", backdropFilter: "blur(10px)" }}>
                  <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg, #00D9FF, #A855F7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px" }}>✓</div>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "32px", fontWeight: "400", color: "#E0E7FF" }}>Message sent!</h3>
                  <p style={{ fontSize: "14px", color: "#CBD5E1" }}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <input className="input-field" placeholder="Your name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} />
                  <input className="input-field" placeholder="Email address" type="email" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} />
                  <textarea className="input-field" placeholder="Tell me about your project…" rows={5} style={{ resize: "vertical" }} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} />
                  <button className="cta-btn" onClick={handleSend} style={{ alignSelf: "flex-start" }}>
                    Send message →
                  </button>
                </div>
              )}
            </FadeInUp>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ borderTop: "1px solid rgba(0, 217, 255, 0.1)", padding: "40px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1400px", margin: "0 auto", flexWrap: "wrap", gap: "20px" }}>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", background: "linear-gradient(135deg, #00D9FF, #A855F7)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Alex <em>Carter</em></span>
          <span style={{ fontSize: "13px", color: "#64748B" }}>© 2024 · Crafted with care</span>
          <div style={{ display: "flex", gap: "24px" }}>
            {NAV_LINKS.map((l) => (
              <span key={l} className="nav-link" style={{ fontSize: "12px" }} onClick={() => scrollTo(l.toLowerCase())}>{l}</span>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}

function SkillBar({ skill }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ paddingBottom: "24px", paddingTop: "24px", borderBottom: "1px solid rgba(0, 217, 255, 0.1)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <span style={{ fontSize: "14px", fontWeight: "600", color: "#E0E7FF" }}>{skill.label}</span>
        <span style={{ fontSize: "13px", color: "#00D9FF", fontWeight: "600" }}>{skill.level}%</span>
      </div>
      <div style={{ height: "6px", background: "rgba(0, 217, 255, 0.1)", borderRadius: "100px", overflow: "hidden", border: "1px solid rgba(0, 217, 255, 0.2)" }}>
        <div
          className="skill-bar-fill"
          style={{ height: "100%", borderRadius: "100px", width: visible ? skill.level + "%" : "0%" }}
        />
      </div>
    </div>
  );
}
