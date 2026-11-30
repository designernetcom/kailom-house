"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { Arrow } from "../../components/site-shared";

const nucmoHeroImage = "https://5.imimg.com/data5/SELLER/PDFImage/2023/7/329999264/VJ/JK/WK/966043/nucmo-intelligent-torque-control-electric-screwdrivers-250x250.png";

const nucmoImages = {
  electric: "/assets/img/nucmo/nucmo-electric-screwdriver.png",
  cordless: "/assets/img/nucmo/nucmo-cordless-tightening-tool.png",
} as const;

const systemFeatures = [
  ["01", "Real-time control", "I/O port for real-time control and data record."],
  ["02", "Graphic analysis", "Tightening process graphic data and analysis for a clearer production view."],
  ["03", "Part identification", "Barcode scanner port for part-code scanning and identification."],
  ["04", "Remote setup", "Real-time parameter remote setup and display with practical operator ergonomics."],
  ["05", "Multi-tool control", "One controller can connect to multiple screwdrivers with different settings."],
] as const;

const toolCapabilities = [
  ["Torque / angle / speed", "Control the fastening strategy around the parameters that matter to the joint."],
  ["Count / alarm data", "Collect tightening count and alarm information so incomplete or abnormal cycles are easier to catch."],
  ["Connected operation", "Support wireless data upload, USB-C parameter setup and optional barcode or QR scanning."],
  ["Operator feedback", "OLED display, sound and light alerts help bring the right information closer to the operator."],
] as const;

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <p className="section-label nucmo-section-label">
      <span>{number}</span>
      {children}
    </p>
  );
}

export default function NucmoContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuRef.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [menuOpen]);

  return (
    <div className="nucmo-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader
        menuOpen={menuOpen}
        scrolled={scrolled}
        menuRef={menuRef}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onNavigate={() => setMenuOpen(false)}
        solid
      />

      <main id="main" inert={menuOpen}>
        <section className="nucmo-hero" aria-labelledby="nucmo-hero-title">
          <div className="shell nucmo-hero-grid">
            <div className="nucmo-hero-copy">
              <div className="nucmo-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Industry 4.0</span><span>/</span><span>Nucmo Tools</span></div>
              <p className="eyebrow orange-text"><i /> Nucmo / smart assembly</p>
              <h1 id="nucmo-hero-title">Intelligent<br /><span>tightening.</span></h1>
              <p className="nucmo-hero-lede">A connected tightening control system for industrial assembly lines—bringing tool settings, part identification and fastening data into one clearer production workflow.</p>
              <div className="nucmo-hero-actions">
                <a className="button button-orange" href="#system">Explore the system <Arrow /></a>
                <Link className="text-link" href="/contact">Talk to our team <Arrow /></Link>
              </div>
            </div>
            <div className="nucmo-hero-visual">
              <span className="nucmo-visual-grid" aria-hidden="true" />
              <div className="nucmo-visual-heading"><span>NUCMO</span><small>Invented for motion</small></div>
              <div className="nucmo-visual-product"><Image src={nucmoHeroImage} alt="Nucmo intelligent torque-control electric screwdrivers" fill priority sizes="(max-width: 800px) 78vw, 39vw" unoptimized /></div>
              <div className="nucmo-visual-tags"><span>Torque</span><span>Data</span><span>Control</span></div>
              <div className="nucmo-visual-caption"><span>IFACTORY / INDUSTRY 4.0</span><span>01 / 03</span></div>
            </div>
          </div>
          <div className="shell nucmo-hero-rail"><span><b>01</b> Smart tightening</span><span><b>02</b> Live data</span><span><b>03</b> Flexible control</span><span className="micro">Nucmo / assembly intelligence</span></div>
        </section>

        <section className="section nucmo-intro" id="system" aria-labelledby="nucmo-system-title">
          <div className="shell">
            <SectionLabel number="01">Intelligent tightening control system</SectionLabel>
            <div className="nucmo-intro-heading"><h2 id="nucmo-system-title">IFACTORY — <em>ready for industry 4.0.</em></h2><p>Connect the tightening process to the information around it. Nucmo brings control, records and operator feedback into one practical system.</p></div>
            <div className="nucmo-feature-grid">
              {systemFeatures.map(([number, title, description]) => <article className="nucmo-feature" key={number}><span className="nucmo-feature-number">{number}</span><h3>{title}</h3><p>{description}</p><Arrow /></article>)}
            </div>
          </div>
        </section>

        <section className="nucmo-process" aria-labelledby="nucmo-process-title">
          <div className="shell nucmo-process-grid">
            <div className="nucmo-process-visual"><div className="nucmo-process-ring nucmo-process-ring--outer" /><div className="nucmo-process-ring nucmo-process-ring--inner" /><div className="nucmo-process-center"><span>DATA</span><strong>+</strong><span>CONTROL</span></div><span className="nucmo-process-code">N / 04</span><span className="nucmo-process-note">Measure / identify / improve</span></div>
            <div className="nucmo-process-copy"><p className="eyebrow orange-text"><i /> From tool to line</p><h2 id="nucmo-process-title">Every fastening cycle leaves a <em>clearer signal.</em></h2><p>By combining tightening control with data collection and part identification, the production team can see more than whether a screw was driven. The system helps turn each cycle into usable process information.</p><div className="nucmo-process-steps"><span><b>01</b> Set the strategy</span><span><b>02</b> Identify the part</span><span><b>03</b> Record the result</span></div></div>
          </div>
        </section>

        <section className="section nucmo-tools" aria-labelledby="nucmo-tools-title">
          <div className="shell">
            <div className="nucmo-tools-heading"><div><SectionLabel number="02">Brushless electric screwdriver</SectionLabel><h2 id="nucmo-tools-title">A smarter tool<br /><em>at the joint.</em></h2></div><p>Designed for connected tightening workflows, Nucmo intelligent screwdrivers put the fastening strategy and the operator&apos;s next decision closer together.</p></div>
            <div className="nucmo-tools-grid"><div className="nucmo-tool-gallery"><figure className="nucmo-tool-image"><Image src={nucmoImages.electric} alt="Nucmo electric screwdriver" fill sizes="(max-width: 800px) 92vw, 24vw" /><span className="micro">Nucmo / electric screwdriver</span></figure><figure className="nucmo-tool-image"><Image src={nucmoImages.cordless} alt="Nucmo cordless tightening tool" fill sizes="(max-width: 800px) 92vw, 24vw" /><span className="micro">Nucmo / cordless tool</span></figure></div><div className="nucmo-capability-list">{toolCapabilities.map(([title, description], index) => <article className="nucmo-capability" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div><Arrow /></article>)}</div></div>
          </div>
        </section>

        <section className="nucmo-cta" id="contact" aria-labelledby="nucmo-cta-title"><div className="shell nucmo-cta-inner"><div><p className="eyebrow"><i /> Selection support</p><h2 id="nucmo-cta-title">Ready to make your tightening process <span>more intelligent?</span></h2></div><div><p>Tell us about the assembly, tool count, torque strategy or traceability requirement. Kailom House can help you plan the right Nucmo conversation.</p><a className="button button-orange" href="mailto:sales.kailomhouse@gmail.com?subject=Nucmo%20system%20enquiry">Start an enquiry <Arrow /></a></div></div></section>
      </main>

      <SiteFooter menuOpen={menuOpen} />
    </div>
  );
}
