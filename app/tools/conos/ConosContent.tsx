"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { Arrow } from "../../components/site-shared";
import { conosProducts } from "./conos-products";

const workshopImage = "/assets/img/all-images/kailom-about-precision-workshop.png";

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <p className="section-label conos-section-label">
      <span>{number}</span>
      {children}
    </p>
  );
}

const productSummaries = [
  {
    slug: "electronic-screwdriver-torque-calibration",
    number: "01",
    type: "Torque calibration / accessory",
    title: "Electronic Screwdriver Torque Calibration",
    model: "T-10 / T-100",
    description: "Digital torque meter with dual-monitor display, auto reset and selectable measurement units for screwdriver verification.",
  },
  {
    slug: "electric-screwdrivers",
    number: "02",
    type: "Power assembly tools",
    title: "Electric Screwdrivers",
    model: "AC-BL / X-A / RE-F6BL / F / RE / CY",
    description: "Industrial torque-control electric screwdrivers across brushless, direct plug-in, low-voltage DC and intelligent assembly families.",
  },
] as const;

const milestones = [
  ["1975", "First professional industrial-grade electric screwdriver manufacturer in Taiwan."],
  ["1998", "More than 30 patents held across Taiwan, Korea, China, Italy, the United States and other markets."],
  ["2000", "ISO9001 Quality Management System certification."],
  ["2008", "Low-voltage DC brushless electric screwdriver technology introduced."],
  ["2014", "Multi-functional, direct plug-in brushless electric screwdriver launched."],
] as const;

export default function ConosContent() {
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
    <div className="conos-page">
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
        <section className="conos-hero" aria-labelledby="conos-hero-title">
          <div className="conos-hero-grid">
            <div className="conos-hero-copy">
              <div className="conos-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Industry 4.0</span><span>/</span><span>Conos</span></div>
              <p className="eyebrow orange-text"><i /> Conos / industrial electric screwdrivers</p>
              <h1 id="conos-hero-title">Precision<br /><span>in every turn.</span></h1>
              <p className="conos-hero-lede">Professional industrial torque-control electric screwdrivers and calibration tools, developed with a long view of reliability, quality and service.</p>
              <div className="conos-hero-actions">
                <a className="button button-orange" href="#products">Explore Conos products <Arrow /></a>
                <Link className="text-link" href="/contact">Talk to our team <Arrow /></Link>
              </div>
            </div>
            <div className="conos-hero-visual">
              <Image src={workshopImage} alt="Industrial technician using a precision assembly tool" fill priority sizes="(max-width: 800px) 100vw, 50vw" />
              <div className="conos-hero-visual-overlay" />
              <div className="conos-hero-mark" aria-hidden="true">CONOS<span>1975 / 2024</span></div>
              <div className="conos-hero-visual-caption"><span>Industrial electric screwdrivers</span><span>01 / 04</span></div>
            </div>
          </div>
          <div className="shell conos-hero-rail"><span><b>01</b> Torque control</span><span><b>02</b> Industrial durability</span><span><b>03</b> Global patents</span><span className="micro">Conos / Since 1975</span></div>
        </section>

        <section className="section conos-story" id="overview" aria-labelledby="conos-story-title">
          <div className="shell">
            <SectionLabel number="01">About Conos</SectionLabel>
            <div className="conos-story-heading">
              <h2 id="conos-story-title">A trusted name in <em>controlled fastening.</em></h2>
              <p>Professional. Quality. Service. Innovation.</p>
            </div>
            <div className="conos-story-grid">
              <div className="conos-story-copy">
                <p className="conos-lead">Conos is a well-established company, specializing in the development and manufacturing of industrial-grade electric screwdrivers.</p>
                <p>Founded in 1975, Conos has built a strong reputation for its commitment to innovation, quality, and customer service. The company is known for producing durable, reliable tools that meet the demanding needs of various industrial applications.</p>
              </div>
              <div className="conos-story-copy">
                <p>Conos has a rich history of technological advancements, including the creation of Taiwan&apos;s first industrial-grade electric screwdriver and the development of numerous patented technologies across the globe. Their products are renowned for features such as torque control, durability, and precision, making them a trusted choice for professionals worldwide.</p>
                <Link className="text-link" href="#history">View the Conos timeline <Arrow /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="conos-principles" aria-label="Conos product principles">
          <div className="shell conos-principles-grid">
            <div><span className="conos-principle-number">/ 01</span><h3>Control</h3><p>Torque-control systems designed for repeatable fastening and measurable results.</p></div>
            <div><span className="conos-principle-number">/ 02</span><h3>Durability</h3><p>Clutches, gear blocks and motors developed for demanding production environments.</p></div>
            <div><span className="conos-principle-number">/ 03</span><h3>Precision</h3><p>Technology and accessories that help teams hold quality through every assembly cycle.</p></div>
          </div>
        </section>

        <section className="section conos-products" id="products" aria-labelledby="conos-products-title">
          <div className="shell">
            <div className="conos-section-heading">
              <div><SectionLabel number="02">Conos product range</SectionLabel><h2 id="conos-products-title">Two starting points<br /><em>for better assembly.</em></h2></div>
              <p>From checking the torque already delivered to selecting the right industrial screwdriver family, Conos supports the complete fastening conversation.</p>
            </div>
            <div className="conos-product-grid">
              {productSummaries.map((product, index) => {
                const productData = conosProducts[index];
                return (
                  <article className={`conos-product-card ${index === 0 ? "is-dark" : ""}`} key={product.slug}>
                    <div className="conos-product-card-top"><span className="micro">{product.type}</span><span className="conos-product-number">{product.number}</span></div>
                    <div className="conos-product-card-image">
                      <Image src={productData.images[0].src} alt={productData.images[0].alt} fill sizes="(max-width: 750px) 90vw, 42vw" unoptimized />
                    </div>
                    <div className="conos-product-card-bottom"><span className="conos-product-model">{product.model}</span><h3>{product.title}</h3><p>{product.description}</p><Link className="text-link" href={`${conosCategoryPath}/${product.slug}`}>View product <Arrow /></Link></div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="conos-feature-banner" aria-labelledby="conos-feature-title">
          <div className="shell conos-feature-inner">
            <p className="eyebrow"><i /> Designed for the line</p>
            <h2 id="conos-feature-title">The right torque<br /><span>makes the work clearer.</span></h2>
            <div className="conos-feature-bottom"><p>Conos combines torque control, motor technology and practical service support for professionals who cannot afford uncertainty in the assembly process.</p><Link className="text-link" href="/contact">Discuss an application <Arrow /></Link></div>
          </div>
        </section>

        <section className="section conos-history" id="history" aria-labelledby="conos-history-title">
          <div className="shell">
            <SectionLabel number="03">Built over time</SectionLabel>
            <div className="conos-history-heading"><h2 id="conos-history-title">Innovation with<br /><em>a long memory.</em></h2><p>Conos&apos; development story is rooted in industrial applications and continued investment in product engineering.</p></div>
            <div className="conos-timeline">{milestones.map(([year, text]) => <div className="conos-timeline-item" key={year}><span>{year}</span><p>{text}</p></div>)}</div>
          </div>
        </section>

        <section className="conos-cta" id="contact" aria-labelledby="conos-cta-title">
          <div className="shell conos-cta-inner"><div><p className="eyebrow"><i /> Selection support</p><h2 id="conos-cta-title">Find the Conos solution for your <span>application.</span></h2></div><div><p>Tell us about your tool type, torque range, production requirement or calibration need and we&apos;ll help you take the next step.</p><a className="button button-orange" href="mailto:sales.kailomhouse@gmail.com?subject=Conos%20product%20enquiry">Start an enquiry <Arrow /></a></div></div>
        </section>
      </main>

      <SiteFooter menuOpen={menuOpen} />
    </div>
  );
}

const conosCategoryPath = "/tools/conos";
