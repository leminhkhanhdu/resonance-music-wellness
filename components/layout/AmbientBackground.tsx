export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink bg-mesh">
      <div className="sonic-grid absolute inset-0 opacity-40" />
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-aurora/10 blur-3xl" />
      <div className="absolute -right-24 top-6 h-96 w-96 rounded-full bg-lilac/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-coral/10 blur-3xl" />
    </div>
  );
}
