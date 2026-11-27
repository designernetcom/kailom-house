import type { Metadata } from "next";
import ConosContent from "./ConosContent";

export const metadata: Metadata = {
  title: "Conos Industrial Electric Screwdrivers | Kailom House",
  description:
    "Explore Conos industrial-grade electric screwdrivers, torque-control tools and electronic screwdriver torque calibration solutions from Kailom House.",
  alternates: { canonical: "/tools/conos" },
};

export default function ConosPage() {
  return <ConosContent />;
}
