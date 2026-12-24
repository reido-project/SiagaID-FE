import EmergencyNumbers from "../../components/EmergencyNumbers";
import Hero from "../../components/Hero";
import ServiceGrid from "../../components/ServiceGrid";

export default function Home() {
  return (
    <main className="w-full text-[#10261f]">
      <Hero />
      <EmergencyNumbers />
      <ServiceGrid />
    </main>
  );
}
