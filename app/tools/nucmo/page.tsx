import type { Metadata } from "next";
import NucmoContent from "./NucmoContent";

export const metadata: Metadata = {
  title: "Nucmo Intelligent Tightening Control System | Kailom House",
  description:
    "Explore Nucmo intelligent tightening control, real-time fastening data, part identification and connected electric screwdriver solutions for Industry 4.0 assembly.",
  alternates: { canonical: "/tools/nucmo" },
};

export default function NucmoPage() {
  return <NucmoContent />;
}
