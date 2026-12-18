/*
 * Emote / Parchment Margins: asymmetric editorial landing page.
 * This page uses paper-like surfaces, ink typography, brass rules, and gentle motion
 * to make a private AI journal feel like a digital heirloom rather than a SaaS dashboard.
 */
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Brain, CalendarDays, Check, ChevronRight, CircleUserRound, Download, Feather, KeyRound, Menu, Moon, Search, ShieldCheck, Sparkles, Sun, X } from "lucide-react";

const mark = "/manus-storage/emote-open-journal-mark_3e0278f5.png";

const features = [
  { icon: BookOpen, number: "01", title: "A place to write freely", copy: "The page stays quiet. No forms to complete, no mood to pick. Just a calm place for what is on your mind." },
  { icon: Brain, number: "02", title: "Patterns, gently noticed", copy: "Each saved entry becomes part of a longer view: your mood, emotional tone, and the themes that keep returning." },
  { icon: Sparkles, number: "03", title: "A chat grounded in you", copy: "Ask about your own journal and Emote looks only to your recent words. Not a vast, generic internet." },
  { icon: CalendarDays, number: "04", title: "A life you can look back on", copy: "Follow a month-by-month timeline, search old entries, and notice what your better days have in common." },
];

const trustPoints = [
  [ShieldCheck, "Your words stay yours", "Export your journal to JSON, TXT, or CSV whenever you like."],
  [KeyRound, "Private by design", "Your entries are not a public feed, and your personal patterns are never turned into a score."],
  [CircleUserRound, "Only your recent writing", "Journal chat is grounded in roughly the last 30 days of your own entries."],
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("emote-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved ? saved === "dark" : prefersDark;
    setDark(initial);
    document.documentElement.classList.toggle("dark", initial);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("emote-theme", next ? "dark" : "light");
  };

  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="site-header">
        <div className="container flex items-center justify-between gap-5 py-5 lg:py-6">
          <a href="#top" className="brand-link" aria-label="Emote home">
            <img src={mark} alt="" className="brand-mark" />
            <span className="brand-wordmark">Emote</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm md:flex" aria-label="Main navigation">
            <a href="#how-it-works" className="nav-link">How it works</a>
            <a href="#privacy" className="nav-link">Privacy</a>
            <a href="#features" className="nav-link">What’s inside</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <button onClick={toggleTheme} className="icon-button" aria-label={dark ? "Use light theme" : "Use dark theme"} title="Toggle theme">
              {dark ? <Sun size={17} strokeWidth={1.7} /> : <Moon size={17} strokeWidth={1.7} />}
            </button>
            <a href="/login" className="login-link hidden sm:inline-flex">Log in</a>
            <a href="/signup" className="button button-small hidden sm:inline-flex">Sign up <ArrowRight size={15} /></a>
            <button className="icon-button md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen && <div className="mobile-menu md:hidden"><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="#privacy" onClick={() => setMenuOpen(false)}>Privacy</a><a href="#features" onClick={() => setMenuOpen(false)}>What’s inside</a><a href="/login">Log in</a><a href="/signup" className="button button-small">Sign up <ArrowRight size={15} /></a></div>}
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-wash" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-rule" /> A private journal, quietly intelligent</p>
              <h1>Journal with <em>AI insight.</em></h1>
              <p className="hero-lede">Write what is here. Emote notices the patterns in your own words, so you can look back with a little more clarity.</p>
              <div className="hero-actions"><a href="/signup" className="button">Start journaling <ArrowRight size={17} /></a><a href="/login" className="text-link">I already have an account <ChevronRight size={15} /></a></div>
              <p className="hero-note"><Feather size={14} /> No mood-picker. No performance. Just your words.</p>
            </div>
            <div className="hero-visual">
              <div className="ink-orbit" aria-hidden="true"><div className="ink-orbit-line" /><div className="moving-pen" style={{ transform: `translate3d(${scrollProgress * 230}px, ${scrollProgress * 135}px, 0) rotate(${28 + scrollProgress * 38}deg)` }}><Feather size={40} strokeWidth={1.1} /></div><span className="ink-orbit-dot dot-one" /><span className="ink-orbit-dot dot-two" /><span className="ink-orbit-dot dot-three" /></div><div className="hero-frame kinetic-frame"><div className="writing-surface"><span className="surface-label">entry / still becoming</span><div className="writing-lines"><i /><i /><i /><i /><i /><i /></div><div className="typing-cursor" aria-hidden="true" /></div><div className="frame-caption"><span>the page is listening</span><span>{Math.round(scrollProgress * 100)}% in view</span></div></div>
              <div className="floating-note"><span className="note-dot" /> <span>quietly noticing<br /><strong>what returns</strong></span></div>
              <div className="hero-scribble" aria-hidden="true">a place to<br /><em>come back to</em></div>
            </div>
          </div>
          <div className="hero-bottom-rule container"><span>01</span><span>the beginning of a longer view</span><span>↓</span></div><div className="scroll-thread" aria-hidden="true"><span style={{ height: `${Math.max(8, scrollProgress * 100)}%` }} /><b style={{ top: `${Math.max(0, scrollProgress * 100)}%` }}>✦</b></div>
        </section>

        <section id="features" className="section section-features">
          <div className="container">
            <div className="section-intro split-intro"><div><p className="eyebrow"><span className="eyebrow-rule" /> What’s inside</p><h2>More than a blank page.<br /><em>A kinder way to notice.</em></h2></div><p className="section-lede">Emote makes space for the daily writing, then gives you something thoughtful to return to when you need a wider view.</p></div>
            <div className="margin-note feature-note">catalogue / the inside pages<br /><em>kept in order,<br />never boxed in</em></div><div className="feature-list">{features.map(({ icon: Icon, number, title, copy }) => <article className="feature-card" key={title}><div className="feature-top"><span className="feature-number">{number}</span><Icon size={25} strokeWidth={1.2} /></div><h3>{title}</h3><p>{copy}</p><span className="card-arrow"><ArrowRight size={17} /></span></article>)}</div>
          </div>
        </section>

        <section id="privacy" className="trust-section">
          <div className="container trust-grid">
            <div className="trust-heading"><p className="eyebrow light-eyebrow"><span className="eyebrow-rule" /> The trust part matters</p><h2>Your journal is not a product demo.</h2><p>It is a record of your life. Emote treats it with the care that deserves.</p></div>
            <div className="trust-points">{trustPoints.map(([Icon, title, copy]) => <div className="trust-point" key={title as string}><div className="trust-icon"><Icon size={19} strokeWidth={1.5} /></div><div><h3>{title as string}</h3><p>{copy as string}</p></div></div>)}</div>
          </div>
        </section>

        <section id="how-it-works" className="section how-section">
          <div className="container"><div className="section-intro centered-intro"><p className="eyebrow"><span className="eyebrow-rule" /> How it works</p><h2>Three small steps.<br /><em>A longer understanding.</em></h2></div><div className="margin-note">field note / 02<br /><em>the small things<br />become a pattern</em></div><div className="steps"><div className="step"><div className="step-badge">1</div><h3>Write</h3><p>Open the page and write freely. Nothing to fill in but the words.</p></div><div className="step-connector" aria-hidden="true" /><div className="step"><div className="step-badge">2</div><h3>Save</h3><p>Emote quietly reads for mood, emotions, and themes as your entry is saved.</p></div><div className="step-connector" aria-hidden="true" /><div className="step"><div className="step-badge">3</div><h3>Look back</h3><p>See the view across your days, then ask your own journal what it remembers.</p></div></div></div>
        </section>

        <section className="final-cta"><div className="container final-cta-inner"><span className="cta-page-mark" aria-hidden="true">✦</span><div><p className="eyebrow light-eyebrow"><span className="eyebrow-rule" /> Begin anywhere</p><h2>A little more clarity,<br /><em>kept in your own words.</em></h2></div><a href="/signup" className="button button-light">Sign up free <ArrowRight size={17} /></a></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a href="#top" className="brand-link"><img src={mark} alt="" className="brand-mark footer-mark" /><span className="brand-wordmark">Emote</span></a><p>© 2026 Emote. A quieter place to notice.</p><div className="footer-links"><a href="/login">Log in</a><a href="/signup">Sign up</a></div></div></footer>
    </div>
  );
}
