"use client";

import dynamic from "next/dynamic";
import { useTerminal } from "@/context/TerminalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MissionGrid from "@/components/dashboard/MissionGrid";
import BootSequence from "@/components/BootSequence";
import ContactModal from "@/components/dashboard/ContactModal";

const ThreeBackground = dynamic(() => import("@/components/ThreeBackground"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-background" />,
});

export default function PortfolioShell() {
  const { executeCommand, contactModalOpen } = useTerminal();

  return (
    <>
      <ThreeBackground />
      <Navbar onCommand={executeCommand} />
      <main className="flex flex-col items-center px-1.5 sm:px-4 pt-21 sm:pt-24 pb-23 sm:pb-24 min-h-screen">
        <MissionGrid />
      </main>
      <Footer />
      <BootSequence />
      {contactModalOpen && <ContactModal />}
    </>
  );
}
