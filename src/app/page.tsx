import { profile } from "@/data";

// Fase 0: placeholder mínimo. As seções da Home entram a partir da Fase 1.
export default function Home() {
  return (
    <main className="px-gutter py-section">
      <h1 className="font-display text-section font-semibold">{profile.name}</h1>
      <p className="mt-4 text-lead text-fg-muted">{profile.title.pt}</p>
    </main>
  );
}
