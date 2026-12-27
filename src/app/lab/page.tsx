import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical } from "lucide-react";
import Controls from "@/components/controls";
import { SITE } from "@/lib/data";
import Viewer from "./viewer";
import "./lab.css";

export const metadata: Metadata = {
  title: "Lab",
  description: "Inspect interactive 3D concepts of Ahqaf Ali’s hybrid VTOL and MineX rover.",
  alternates: { canonical: "/lab" },
  openGraph: {
    title: "Ahqaf Ali — Lab",
    url: "/lab",
    description: "Hybrid VTOL and MineX rover concepts in 3D.",
  },
};

export default async function Lab({ searchParams }: { searchParams: Promise<{ model?: string }> }) {
  const { model } = await searchParams;
  return (
    <main className="lab-shell">
      <header className="lab-header">
        <nav aria-label="Breadcrumb">
          <Link href="/">{SITE.name}</Link>
          <span>/</span>
          <h1>
            <FlaskConical size={19} />
            Lab
          </h1>
        </nav>
        <Controls />
      </header>
      <Viewer initial={model === "minex" ? "minex" : "vtol"} />
      <footer className="lab-footer">
        <Link href="/">Back to portfolio</Link>
        <a href={"mailto:" + SITE.email}>Email me</a>
      </footer>
    </main>
  );
}
