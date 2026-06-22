import Link from "next/link";

export function LogoMark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center rounded-2xl border border-white/20 bg-white/10 shadow-glow">
        <span className="absolute h-6 w-6 rounded-full border border-aurora/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-mist transition group-hover:scale-125" />
      </span>
      <span className="font-display text-2xl tracking-tight text-white">Resonance</span>
    </Link>
  );
}
