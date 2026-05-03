"use client";

import { useTerminal } from "@/context/TerminalContext";
import Terminal from "@/components/Terminal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThreeBackground from "@/components/ThreeBackground";

export default function PortfolioShell() {
  const { cancelAndExecute } = useTerminal();

  return (
    <>
      <ThreeBackground />
      <Navbar onCommand={cancelAndExecute} />
      <Terminal />
      <Footer />
    </>
  );
}
