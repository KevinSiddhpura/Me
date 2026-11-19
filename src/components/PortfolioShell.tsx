"use client";

import { useTerminal } from "@/context/TerminalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MissionGrid from "@/components/dashboard/MissionGrid";
import BootSequence from "@/components/BootSequence";
import ContactModal from "@/components/dashboard/ContactModal";

export default function PortfolioShell() {
  const { executeCommand, contactModalOpen } = useTerminal();

  return (
    <div className="flex h-dvh flex-col">
      <Navbar onCommand={executeCommand} />
      <main className="flex min-h-0 flex-1 justify-center px-4 py-4 sm:px-6 sm:py-6">
        <MissionGrid />
      </main>
      <Footer />
      <BootSequence />
      {contactModalOpen && <ContactModal />}
    </div>
  );
}
