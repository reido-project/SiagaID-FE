import { MessageCircle, Phone } from "lucide-react";
import type { Contact } from "../app/api/types";
import ContactButton from "./ContactButton";

const legenda = [
  ["bg-[#b4232c]", "Darurat / SOS"],
  ["bg-[#fbc02d]", "Berbayar"],
  ["bg-[#2fad6f]", "Gratis"],
];

function hrefKontak({ type, contact }: Contact) {
  const nomor = contact.replace(/[^\d+]/g, "");
  if (type !== "Whatsapp") return `tel:${nomor}`;
  // wa.me butuh kode negara tanpa "+"
  return `https://wa.me/${nomor.replace(/^\+/, "").replace(/^0/, "62")}`;
}

export default function ContactList({ contacts }: { contacts: Contact[] }) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-xl font-bold">Nomor kontak</h2>
        <p className="text-xs text-gray-500">Pilih kontak sesuai kebutuhan Anda.</p>
      </div>
      <ul className="flex justify-center gap-4 text-[11px] text-gray-600">
        {legenda.map(([bg, teks]) => (
          <li key={teks} className="flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-sm ${bg}`} /> {teks}
          </li>
        ))}
      </ul>
      <ContactButton href="tel:112" tone="darurat" icon={Phone} label="Darurat / SOS" value="112" />
      {contacts.map((c) => {
        const wa = c.type === "Whatsapp";
        const gratis = c.price === "Gratis";
        const nama = wa ? "WhatsApp" : c.type;
        return (
          <ContactButton key={c.id} href={hrefKontak(c)} value={c.contact}
            tone={gratis ? "gratis" : "berbayar"} icon={wa ? MessageCircle : Phone}
            label={gratis ? `Gratis / ${nama}` : `${nama} (${c.price})`} />
        );
      })}
      <p className="text-center text-xs text-gray-500">112 untuk keadaan darurat.</p>
    </section>
  );
}
