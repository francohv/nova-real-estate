import NRNavbar from "@/components/NR-Navbar";
import NRHero from "@/components/NR-Hero";
import NRProperties from "@/components/NR-Properties";
import NRServices from "@/components/NR-Services";
import NRWhyUs from "@/components/NR-WhyUs";
import NRProcess from "@/components/NR-Process";
import NRZones from "@/components/NR-Zones";
import NRTeam from "@/components/NR-Team";
import NRTestimonials from "@/components/NR-Testimonials";
import NRFinalCta from "@/components/NR-FinalCta";
import NRContact from "@/components/NR-Contact";
import NRFooter from "@/components/NR-Footer";
import NRWhatsAppFloat from "@/components/NR-WhatsAppFloat";

export default function NovaRealEstatePage() {
  return (
    <main className="min-h-screen bg-nr-black">
      <NRNavbar />
      <NRHero />
      <NRProperties />
      <NRServices />
      <NRWhyUs />
      <NRProcess />
      <NRZones />
      <NRTeam />
      <NRTestimonials />
      <NRFinalCta />
      <NRContact />
      <NRFooter />
      <NRWhatsAppFloat />
    </main>
  );
}
