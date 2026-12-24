import { ArrowRight, type LucideIcon } from "lucide-react";

const warna = {
  darurat: "bg-[#b4232c] text-white",
  berbayar: "bg-[#fbc02d] text-[#10261f]",
  gratis: "bg-[#2fad6f] text-[#10261f]",
};

export default function ContactButton({ href, tone, icon: Icon, label, value }: {
  href: string;
  tone: keyof typeof warna;
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <a href={href}
      {...(href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}
      className={`group flex items-center gap-4 rounded-2xl p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:brightness-105 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14553f] ${warna[tone]}`}>
      <span className="rounded-xl bg-black/10 p-3"><Icon size={20} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-bold">{label}</span>
        <span className="block break-all text-base font-bold">{value}</span>
      </span>
      <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
    </a>
  );
}
