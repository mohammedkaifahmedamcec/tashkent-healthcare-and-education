"use client";
import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SectorNav from "@/components/SectorNav";
import GalleryGrid, { GalleryItem } from "@/components/GalleryGrid";
import Lightbox from "@/components/Lightbox";
import { sectorThemes } from "@/components/SectorTheme";

export default function HospitalGalleryPage() {
  const theme = sectorThemes.hospital;
  const links = [
    { label: "Overview", href: "/hospital" },
    { label: "About", href: "/hospital/about" },
    { label: "Gallery", href: "/hospital/gallery" },
    { label: "Contact", href: "/hospital/contact" },
  ];

  const items: GalleryItem[] = [
    { id: "1", category: "Facilities", caption: "Modern Hospital Reception", src: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=85&w=1600&auto=format&fit=crop" },
    { id: "2", category: "Patient Care", caption: "Consultation Room", src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=85&w=1600&auto=format&fit=crop" },
    { id: "3", category: "Team", caption: "Medical Professionals", src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=85&w=1600&auto=format&fit=crop" },
    { id: "4", category: "Facilities", caption: "Clinical Environment", src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=85&w=1600&auto=format&fit=crop" },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <SiteHeader />
      <SectorNav base="/hospital" links={links} accent={theme.accent} ink={theme.ink} muted={theme.muted} line={theme.line} baseBg={theme.base} />
      
      <main className="bg-white">
        <section className="max-w-7xl mx-auto px-6 pt-32 pb-16">
          <p className="text-med-teal font-semibold tracking-[0.2em] uppercase text-xs mb-4">Gallery</p>
          <h1 className="font-serif text-5xl text-med-navy">Inside ASM Multi Specialist Hospital and Institution.</h1>
          <p className="text-med-muted mt-4 max-w-lg">A look at our facilities, patient areas, and clinical environments.</p>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-24">
          <GalleryGrid items={items} accent={theme.accent} onItemClick={setActiveIndex} />
        </section>
      </main>

      <Lightbox items={items} currentIndex={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
      <SiteFooter />
    </>
  );
}