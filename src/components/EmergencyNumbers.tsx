const darurat = [
  { nomor: "112", label: "Darurat umum" },
  { nomor: "110", label: "Polisi" },
  { nomor: "113", label: "Pemadam kebakaran" },
  { nomor: "119", label: "Ambulance" },
];

export default function EmergencyNumbers() {
  return (
    <section className="bg-[#e6f2ed]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
        {darurat.map((d) => (
          <a key={d.nomor} href={`tel:${d.nomor}`}>
            <span className="block text-3xl font-bold">{d.nomor}</span>
            <span className="text-xs text-gray-600">{d.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
