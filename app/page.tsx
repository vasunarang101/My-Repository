"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, Code2, Download, ExternalLink, GraduationCap, Mail, MapPin,
  Menu, MonitorSmartphone, Moon, Phone, Send, Smartphone, Sparkles, X
} from "lucide-react";

const email = "vasunarang101@gmail.com";
const phone = "+91 9306432237";
const linkedin = "https://www.linkedin.com/in/vasu-narang-a73310161/";

const experience = [
  { role: "Software Engineer", company: "Codriva Technologies Pvt. Ltd.", period: "Sep 2025 — Present", project: "OGold", detail: "Gold & silver trading application", bullets: ["Develop and enhance mobile features using React Native, TypeScript and Expo.", "Build and refine user-facing screens and workflows with a focus on usability.", "Contribute to application stability and performance through issue investigation and feature improvements."], tags: ["React Native", "TypeScript", "Expo"] },
  { role: "React Native Developer · Contract", company: "Persistent Systems", period: "Mar 2025 — Jun 2025", project: "HHFL UAT", detail: "Financial services application", bullets: ["Designed and implemented application screens using React Native and TypeScript.", "Worked with the client on UI improvements and feature enhancements."], tags: ["React Native", "TypeScript"] },
  { role: "React Native Developer", company: "HTIS Telecom", period: "Dec 2023 — Mar 2025", project: "WFMS EDUCONTENT", detail: "Education solution · Himachal Government & Samsung", bullets: ["Developed an educational content application with audio, video, poems, games and interactive learning modules.", "Contributed to releases published on Samsung Store and Google Play Store.", "Built a supporting React Native application integrated with Firebase.", "Developed an HTML/JavaScript application to track time spent across learning categories."], tags: ["React Native", "Firebase", "HTML", "JavaScript"] },
  { role: "React Native Developer", company: "Eweb A1 Professional Pvt. Ltd.", period: "Apr 2023 — Dec 2023", project: "Leaflet Store", detail: "Multi-store shopping application", bullets: ["Developed a shopping application for browsing and purchasing products across multiple stores.", "Integrated Google Ads and Firebase-based social login.", "Investigated client-reported issues and supported a stable Google Play Store release."], tags: ["React Native", "Firebase", "Google Ads"] },
  { role: "React Native Developer", company: "Stealth Technocrats Pvt. Ltd.", period: "Feb 2022 — Mar 2023", project: "Nuzo App / Website", detail: "E-commerce application", bullets: ["Developed e-commerce features including product listings, cart management, ratings and reviews.", "Implemented functionality that allowed users to add and manage their own products.", "Built UI screens and integrated REST APIs using React Native and React JS."], tags: ["React Native", "React.js", "REST APIs"] }
];

const projects = [
  { name: "OGold", category: "Precious metals · Trading", company: "Codriva Technologies", summary: "A gold and silver trading mobile application. Contributed to feature development, user-facing workflows and experience refinements with React Native, TypeScript and Expo.", stack: ["React Native", "TypeScript", "Expo"], mark: "Au", tone: "gold" },
  { name: "WFMS EDUCONTENT", category: "Education · Digital learning", company: "HTIS Telecom", summary: "An educational content experience featuring audio, videos, poems, games and interactive learning modules, supported by a Firebase-integrated React Native app.", stack: ["React Native", "Firebase", "HTML / JS"], mark: "ED", tone: "blue" },
  { name: "Leaflet Store", category: "E-commerce · Multi-store shopping", company: "Eweb A1 Professional", summary: "A multi-store shopping application that lets users browse and purchase products, with Google Ads and Firebase social-login integrations.", stack: ["React Native", "Firebase", "Google Ads"], mark: "LS", tone: "green" },
  { name: "Nuzo App / Website", category: "E-commerce · Marketplace", company: "Stealth Technocrats", summary: "An e-commerce experience with product listings, cart management, ratings and reviews, including features for users to add and manage products.", stack: ["React Native", "React.js", "REST APIs"], mark: "NZ", tone: "violet" },
  { name: "HHFL UAT", category: "Financial services", company: "Persistent Systems · Contract", summary: "Worked on application screens and UI enhancements using React Native and TypeScript in collaboration with the client.", stack: ["React Native", "TypeScript"], mark: "HF", tone: "coral" }
];

const skillGroups = [
  { title: "Mobile development", note: "Core focus", items: ["React Native", "Expo", "React Native CLI", "Android", "iOS"] },
  { title: "Languages & UI", note: "Frontend", items: ["JavaScript", "TypeScript", "React.js", "HTML", "CSS", "jQuery", "Bootstrap"] },
  { title: "State & APIs", note: "Application data", items: ["Redux", "Redux Toolkit", "Axios", "REST API integration", "React Hooks"] },
  { title: "Backend & integrations", note: "Connected services", items: ["Firebase", "Realtime Database", "Firestore", "Push Notifications", "Social Login", "Google Maps", "Google Ads", "Biometric Authentication"] },
  { title: "Delivery & tools", note: "Development workflow", items: ["Git", "GitHub Actions", "Fastlane", "Bitrise", "EAS", "Android Studio", "Xcode"] },
  { title: "Native exposure", note: "Foundational", items: ["Kotlin / Java", "Swift / Objective-C"] }
];

const education = [
  { degree: "Master of Computer Applications (MCA)", school: "Maharaja Agrasen Institute of Management & Technology · Kurukshetra University", period: "2020 — 2022", short: "MCA" },
  { degree: "Bachelor of Computer Applications (BCA)", school: "Tilak Raj Chadha Institute of Management & Technology · Kurukshetra University", period: "2017 — 2020", short: "BCA" },
  { degree: "Senior Secondary · CBSE", school: "Dyal Singh Public School, Jagadhri", period: "2014 — 2015", short: "12th" },
  { degree: "Secondary · ICSE", school: "St. Thomas School, Jagadhri", period: "2012 — 2013", short: "10th" }
];

const nav = [{ label: "About", id: "about" }, { label: "Experience", id: "experience" }, { label: "Skills", id: "skills" }, { label: "Projects", id: "projects" }, { label: "Education", id: "education" }, { label: "Contact", id: "contact" }];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Mobile apps", "E-commerce", "Education", "Finance"];
  const filteredProjects = projects.filter((p) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Mobile apps") return true;
    if (activeFilter === "E-commerce") return p.name === "Leaflet Store" || p.name === "Nuzo App / Website";
    if (activeFilter === "Education") return p.name === "WFMS EDUCONTENT";
    return p.name === "HHFL UAT" || p.name === "OGold";
  });
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };

  return <main>
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark">VN</span><span>vasu<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>{nav.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={15}/></a></nav>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero section-wrap" id="home"><div className="hero-copy">
      <div className="availability"><span className="pulse"/> OPEN TO OPPORTUNITIES <span className="availability-divider">·</span> INDIA</div>
      <p className="hero-kicker">Hello, I’m</p><h1>Vasu Narang<span className="hero-period">.</span></h1>
      <div className="hero-role">React Native Developer <span>·</span> Mobile Application Engineer</div>
      <p className="hero-description">I build and improve cross-platform mobile experiences for Android and iOS. With <strong>4.9 years of experience</strong>, I work across React Native, JavaScript, TypeScript, API integrations and production app delivery.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-ghost" href="/Vasu-Narang-Resume.pdf" download><Download size={16}/> Download resume</a></div>
      <div className="hero-social"><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a><span/> <a href={`mailto:${email}`}>Email <ArrowUpRight size={13}/></a></div>
    </div><div className="hero-visual"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="visual-card"><div className="visual-card-top"><span className="window-dots"><i/><i/><i/></span><span>developer.profile</span><span className="code-live">● LIVE</span></div><div className="code-art"><div className="code-line muted">01 <span>// A little about what I do</span></div><div className="code-line"><b>const</b> developer = {'{'}</div><div className="code-line indent"><span className="code-key">name</span>: <span className="code-string">"Vasu Narang"</span>,</div><div className="code-line indent"><span className="code-key">role</span>: <span className="code-string">"React Native Dev"</span>,</div><div className="code-line indent"><span className="code-key">experience</span>: <span className="code-number">4.9</span>,</div><div className="code-line indent"><span className="code-key">platforms</span>: [<span className="code-string">"iOS"</span>, <span className="code-string">"Android"</span>],</div><div className="code-line indent"><span className="code-key">mindset</span>: <span className="code-string">"Build. Improve. Ship."</span></div><div className="code-line">{'}'};</div><div className="code-line code-cursor">▍</div></div><div className="visual-card-bottom"><span><Smartphone size={15}/> Android</span><span><MonitorSmartphone size={15}/> iOS</span><span><Code2 size={15}/> TypeScript</span></div></div><div className="floating-chip chip-top"><span className="chip-icon">✳</span><span><b>Mobile first</b><small>Android + iOS</small></span></div><div className="floating-chip chip-bottom"><span className="chip-check"><Check size={15}/></span><span><b>Feature to release</b><small>End-to-end delivery</small></span></div><div className="hero-visual-caption"><span className="caption-line"/> BUILDING FOR REAL USERS</div></div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
    </section>

    <section className="metrics section-wrap"><div className="metric"><strong>4.9<span>+</span></strong><span>Years in React Native</span></div><div className="metric"><strong>5</strong><span>Professional teams</span></div><div className="metric"><strong>iOS <i>&</i> Android</strong><span>Cross-platform development</span></div><div className="metric"><strong>4</strong><span>Product domains</span></div></section>

    <section className="section-wrap section-block" id="about"><SectionHeading eyebrow="01 / ABOUT ME" title="A developer who enjoys making things work better." text="A little context about my journey, the products I’ve worked on and how I approach development."/><div className="about-grid"><div className="about-main"><p className="about-lead">I’m a mobile application developer focused on building useful, reliable experiences with <em>React Native.</em></p><p>Over the last 4.9 years, I’ve contributed to applications across e-commerce, education, financial services and precious-metals trading. My work has included building user-facing screens, integrating REST APIs and third-party services, improving existing features, investigating issues and supporting production releases.</p><p>I’m comfortable working with JavaScript and TypeScript, Redux, Expo and Firebase. I value clear implementation, thoughtful UI details and understanding how a feature behaves in a real application—not just how it looks in a design.</p><div className="about-callout"><Sparkles size={18}/><span>My focus: <b>architecture, optimization and meaningful feature development</b> across mobile products.</span></div></div><div className="about-aside"><div className="aside-item"><span className="aside-label">CURRENT ROLE</span><b>Software Engineer</b><span>Codriva Technologies</span></div><div className="aside-item"><span className="aside-label">CORE SPECIALTY</span><b>React Native</b><span>Cross-platform mobile apps</span></div><div className="aside-item"><span className="aside-label">PREFERRED LOCATION</span><b>Delhi NCR, India</b><span>Open to Remote · Hybrid · On-site</span></div><div className="aside-item"><span className="aside-label">CURRENT LEARNING</span><b>Node.js</b><span>Building backend fundamentals</span></div></div></div></section>

    <section className="section-wrap section-block" id="experience"><SectionHeading eyebrow="02 / EXPERIENCE" title="The path so far." text="My professional journey, the teams I’ve worked with and the products I’ve helped build."/><div className="timeline">{experience.map((job, i) => <article className="timeline-item" key={job.company}><div className="timeline-marker"><span>{String(i + 1).padStart(2, "0")}</span></div><div className="timeline-content"><div className="timeline-head"><div><h3>{job.role}</h3><div className="company-name">{job.company}</div></div><span className="period">{job.period}</span></div><div className="work-project"><span>PROJECT</span><b>{job.project}</b><i>{job.detail}</i></div><ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><div className="tag-row">{job.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div></article>)}</div></section>

    <section className="section-wrap section-block" id="skills"><SectionHeading eyebrow="03 / TOOLKIT" title="Tools I use to bring ideas to life." text="A practical toolkit built through hands-on mobile application development and delivery."/><div className="skills-grid">{skillGroups.map((group, i) => <div className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-index">0{i + 1}</span><span className="skill-note">{group.note}</span></div><h3>{group.title}</h3><div className="skill-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div><p className="skills-footnote">Also familiar with basic native Android (Kotlin/Java) and iOS (Swift/Objective-C) codebases. Testing-library experience is currently limited.</p></section>

    <section className="section-wrap section-block" id="projects"><SectionHeading eyebrow="04 / SELECTED WORK" title="Products, not just screens." text="A selection of applications I’ve contributed to. Project descriptions focus on my development work; some product details and client materials may be confidential."/><div className="project-toolbar"><div className="filter-list">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div><span className="project-count">{filteredProjects.length} PROJECTS</span></div><div className="projects-grid">{filteredProjects.map((project, i) => <article className="project-card" key={project.name}><div className={`project-art ${project.tone}`}><span className="project-art-index">0{i + 1} / 0{projects.length}</span><span className="project-monogram">{project.mark}</span><span className="project-art-label">{project.category}</span><ArrowUpRight className="project-art-arrow" size={19}/></div><div className="project-info"><span className="project-company">{project.company}</span><h3>{project.name}</h3><p>{project.summary}</p><div className="tag-row">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div></article>)}</div></section>

    <section className="section-wrap section-block" id="education"><SectionHeading eyebrow="05 / EDUCATION" title="The foundations." text="Formal education that shaped my path into software development."/><div className="education-list">{education.map((item, i) => <div className="education-row" key={item.degree}><div className="education-icon"><GraduationCap size={19}/></div><div className="education-details"><span className="education-short">{item.short}</span><h3>{item.degree}</h3><p>{item.school}</p></div><span className="education-period">{item.period}</span></div>)}</div></section>

    <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="contact-copy"><span className="eyebrow">06 / CONTACT</span><h2>Have a good project<br/>in mind? <em>Let’s talk.</em></h2><p>I’m open to React Native and mobile application development opportunities. If you’re hiring or would like to discuss a project, feel free to reach out.</p><a className="button button-primary" href={`mailto:${email}?subject=Opportunity%20for%20Vasu%20Narang`}>Start a conversation <ArrowUpRight size={17}/></a></div><div className="contact-details"><div className="contact-detail"><span className="contact-icon"><Mail size={18}/></span><div><small>EMAIL</small><a href={`mailto:${email}`}>{email}</a></div><button onClick={copyEmail} aria-label="Copy email">{copied ? <Check size={16}/> : <ArrowUpRight size={16}/>}</button></div><div className="contact-detail"><span className="contact-icon"><Phone size={18}/></span><div><small>PHONE</small><a href="tel:+919306432237">{phone}</a></div><a className="detail-arrow" href="tel:+919306432237"><ArrowUpRight size={16}/></a></div><div className="contact-detail"><span className="contact-icon in-icon">in</span><div><small>LINKEDIN</small><a href={linkedin} target="_blank" rel="noreferrer">Connect with me</a></div><a className="detail-arrow" href={linkedin} target="_blank" rel="noreferrer"><ArrowUpRight size={16}/></a></div><div className="contact-detail"><span className="contact-icon"><MapPin size={18}/></span><div><small>LOCATION PREFERENCE</small><b>Delhi NCR · India</b></div></div></div></div></section>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">VN</span><span>vasu<span className="brand-dot">.</span></span></a><span>Designed & built with care by Vasu Narang.</span><div className="footer-links"><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={12}/></a><a href={`mailto:${email}`}>Email <ExternalLink size={12}/></a><a href="#home">Back to top <ArrowUpRight size={12}/></a></div><small>© {new Date().getFullYear()} Vasu Narang</small></footer>
  </main>;
}
