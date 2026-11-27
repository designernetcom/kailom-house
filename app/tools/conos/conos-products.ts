import type { ProductDetail } from "../../components/ProductDetailPage";

const conosCategory = "/tools/conos";

export const conosProducts: readonly ProductDetail[] = [
  {
    slug: "electronic-screwdriver-torque-calibration",
    sharePath: `${conosCategory}/electronic-screwdriver-torque-calibration`,
    model: "T-10 / T-100",
    name: "DIGITAL TORQUE METER",
    tagline: "Electronic Screwdriver Torque Calibration",
    brand: "Conos",
    category: "Accessories",
    categoryHref: conosCategory,
    description:
      "The T-10 / T-100 digital torque meter is designed for electronic screwdriver torque calibration, with a rechargeable battery and clear measurement controls for industrial verification.",
    images: [
      {
        src: "https://conos.com.tw/wp-content/uploads/2024/03/T10-T100-BG.png",
        alt: "Conos T-10 / T-100 digital torque meter",
      },
    ],
    features: [
      "Dual monitor to display positive and negative torque values",
      "Auto reset function to improve testing speed",
      "Selectable units: kgf-cm, N-m and lb-in",
      "Peak, Track and First Peak measurement modes",
      "Specialized printer support for torque value printouts",
      "Fixture fixing size matches the normal torque tester HP-100",
    ],
    specifications: [
      { label: "Model No.", value: "T-10 / T-100" },
      { label: "T-10 torque capacity", value: "0.15-10.00 kgf-cm / 0.015-0.981 N-m / 0.13-8.68 lbf-in" },
      { label: "T-100 torque capacity", value: "1.5-100.0 kgf-cm / 0.15-9.81 N-m / 1.3-86.8 lbf-in" },
      { label: "Operating modes", value: "Track / Peak / First Peak" },
      { label: "Accuracy", value: "0.5% F.S." },
      { label: "Maximum load", value: "150% of maximum torque" },
      { label: "Dimensions", value: "230(W) x 140(D) x 65(H) mm" },
      { label: "Weight", value: "2.2 kg" },
      { label: "Battery", value: "8-hour charge / 8-hour continuous use / 500 charge cycles" },
      { label: "Charger", value: "Input AC100V-AC240V, 50-60Hz, 0.5A" },
    ],
    technicalNotes: [
      "The digital torque meter includes a rechargeable lithium battery.",
      "Use the supplied test seat, bits, test spring and calibration rod according to the application range.",
      "The specialized printer is available for stored torque value printouts.",
    ],
  },
  {
    slug: "electric-screwdrivers",
    sharePath: `${conosCategory}/electric-screwdrivers`,
    model: "AC-BL / X-A / RE-F6BL / F / RE / CY",
    name: "ELECTRIC SCREWDRIVERS",
    tagline: "Professional industrial torque-control electric screwdrivers",
    brand: "Conos",
    category: "Power Assembly Tools",
    categoryHref: conosCategory,
    description:
      "Conos electric screwdrivers combine torque control, durable clutch mechanisms and industrial motor technology across direct plug-in AC, low-voltage DC, brushless and intelligent K-DUCER families.",
    images: [
      {
        src: "https://conos.com.tw/wp-content/uploads/2024/03/AC-BL-01.png",
        alt: "Conos AC-BL brushless electric screwdriver",
      },
    ],
    features: [
      "Durable clutch mechanism designed to reduce backlash",
      "Steel alloy gear block for reliability and sturdiness",
      "External knurled torque nut for easy torque setup and adjustment",
      "High stability rated at F.S. +/-3% on the reference feature page",
      "High-power rare-earth magnet motors for compact, cool-running output",
      "Models available with automatic clutch, electric torque-control and anti-static options",
    ],
    specifications: [
      { label: "Product families", value: "K-DUCER, AC-BL, AC, X/A, S, RE/F-6BL, F-3BL, F, RE, RE/F-D, CY and Traditional/Vacuum" },
      { label: "AC-BL power", value: "Direct plug-in AC110V / AC220V" },
      { label: "AC-BL speed selection", value: "1000 / 700 / 400 rpm plus soft-start variants" },
      { label: "AC-BL maximum torque", value: "Up to 45 kgf-cm" },
      { label: "Control options", value: "Automatic clutch, electric torque-control and semi-automatic models" },
      { label: "Brushless options", value: "AC-BL and low-voltage DC RE/F-6BL and F-3BL series" },
      { label: "Intelligent assembly", value: "K-DUCER transducerized system with KDU-1A controller and KDS screwdrivers" },
    ],
    technicalNotes: [
      "R.P.M. may vary according to input voltage.",
      "Torque reference: 1.0 kgf-cm = 0.098 N-m = 0.868 lbf-in.",
      "Special models are available on request; select the family and torque range for the application before enquiring.",
    ],
  },
] as const;

export function getConosProduct(slug: string) {
  return conosProducts.find((product) => product.slug === slug) ?? null;
}
