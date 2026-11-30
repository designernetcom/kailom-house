import Image from "next/image";
import Link from "next/link";

export const navItems = [
  ["Home", "/"],
  ["About us", "/about"],
  ["Tools", "#products"],
  ["Industry 4.0", "#solutions"],
  ["Contact Us", "/contact"],
] as const;

export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/kailomhouse0712/", className: "facebook" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/kailom-house/", className: "linkedin" },
  { name: "Instagram", href: "https://www.instagram.com/kailomhouse/", className: "instagram" },
  { name: "WhatsApp", href: "https://wa.me/917457026443", className: "whatsapp" },
] as const;

export function SocialIcon({ name }: { name: (typeof socialLinks)[number]["name"] }) {
  if (name === "Facebook") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M13.5 21v-8h2.75l.4-3H13.5V8.1c0-.87.24-1.47 1.5-1.47h1.8V3.95c-.31-.04-1.38-.13-2.62-.13-2.6 0-4.38 1.59-4.38 4.52V10H7v3h2.8v8h3.7Z" />
      </svg>
    );
  }

  if (name === "Instagram") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.45" cy="6.65" r="1.15" fill="currentColor" />
      </svg>
    );
  }

  if (name === "WhatsApp") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M20.2 11.55a8.2 8.2 0 0 1-12.1 7.2L3.8 20l1.3-4.15A8.2 8.2 0 1 1 20.2 11.55Z" />
        <path fill="currentColor" d="M9.25 7.7c.2-.18.46-.2.67-.08l1.1.67c.23.14.32.43.21.68l-.43.98c.45.82 1.12 1.48 1.94 1.94l.98-.43c.25-.11.54-.02.68.21l.67 1.1c.13.21.1.48-.08.67l-.39.4c-.38.39-.96.52-1.47.32-1.12-.43-2.1-1.1-2.92-1.92a8.1 8.1 0 0 1-1.92-2.92c-.2-.51-.07-1.09.32-1.47l.4-.39Z" />
      </svg>
    );
  }

  return (
    <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M5.15 8.2A1.8 1.8 0 1 0 5.15 4.6a1.8 1.8 0 0 0 0 3.6ZM3.6 9.65h3.1V20.5H3.6V9.65Zm5.05 0h2.98v1.48h.04c.42-.8 1.47-1.64 3.03-1.64 3.24 0 3.84 2.13 3.84 4.9v6.11h-3.1V15.1c0-1.29-.02-2.95-1.8-2.95-1.81 0-2.09 1.41-2.09 2.86v5.49h-3.1V9.65Z" />
    </svg>
  );
}

export function SocialRail() {
  return (
    <nav className="site-social-rail" aria-label="Kailom House social media">
      <span className="site-social-label">Connect</span>
      {socialLinks.map((social) => (
        <a
          key={social.name}
          className={`site-social-link ${social.className}`}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Kailom House on ${social.name}`}
        >
          <SocialIcon name={social.name} />
        </a>
      ))}
    </nav>
  );
}

type ToolItem = {
  label: string;
  hasSubmenu: boolean;
  href?: string;
  children?: readonly (string | ToolNode)[];
};

export type ToolNode = {
  label: string;
  href?: string;
  children?: readonly (string | ToolNode)[];
};

export const toolsItems: readonly ToolItem[] = [
  {
    label: "Kailom Tools",
    hasSubmenu: true,
    href: "/tools/impact-wrenches",
    children: [
      "IMPACT WRENCHES / RATCHET WRENCHES",
      { label: "AIR DRILLS", href: "/tools/air-drills" },
      { label: "ABRASIVE TOOLS", href: "/tools/abrasive-tools" },
      { label: "AIR RIVETERS / NUT SETTERS / AIR HAMMERS", href: "/tools/air-riveters" },
      { label: "ENGRAVING TOOL / AIR SAW / FILER", href: "/tools/engraving-tools" },
    ],
  },
  {
    label: "Mountz (Tools & Torque Testers)",
    hasSubmenu: true,
    children: [
      {
        label: "Torque Analyzers & Sensors",
        children: [
          { label: "Torque Analyzers", href: "/tools/torque-analyzers" },
          { label: "Torque Sensors", href: "/tools/torque-sensors" },
        ],
      },
      {
        label: "Power Assembly Tools",
        children: [
          { label: "Electric Screwdrivers", href: "/tools/electric-screwdrivers" },
          { label: "DC Control Tools", href: "/tools/dc-control-tools" },
        ],
      },
      {
        label: "Torque Wrenches",
        children: [
          { label: "Cam-Over Wrenches", href: "/tools/cam-over-wrenches" },
          { label: "Break-Over Wrenches", href: "/tools/break-over-wrenches" },
          { label: "Click Wrenches", href: "/tools/click-wrenches" },
        ],
      },
    ],
  },
  {
    label: "Firebird (Pneumatic Tools)",
    hasSubmenu: false,
    href: "/tools/firebird",
  },
  { label: "FAR (Fastening Tools)", hasSubmenu: false, href: "/tools/far-tools" },
  { label: "Torero (Oil Pulse Tools)", hasSubmenu: false, href: "/tools/torero-oil-pulse-tools" },
] as const;

export const industryItems: readonly ToolItem[] = [
  {
    label: "KUKEN Japan",
    hasSubmenu: false,
    href: "/tools/kuken-air-tools",
  },
  {
    label: "Nucmo Tools",
    hasSubmenu: false,
    href: "/tools/nucmo",
  },
  { label: "Conos", hasSubmenu: false, href: "/tools/conos" },
] as const;

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      className="arrow"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={down ? { rotate: "90deg" } : undefined}
    >
      <path d="M4 12h15M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Kailom House home">
      <span className="brand-art">
        <Image
          src="/assets/img/logo/kailom/kailom-logo-full.png"
          alt="Kailom"
          width={5680}
          height={3264}
          sizes="200px"
          loading="eager"
        />
      </span>
      <span>HOUSE / INDUSTRIAL TOOLS</span>
    </Link>
  );
}
