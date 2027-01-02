import { useNavigate } from "react-router-dom";

export default function TungstenAtom() {
  const navigate = useNavigate();
  return (
    <main className="min-h-screen bg-background px-2 py-3 md:px-4">
      <div className="mx-auto mb-3 max-w-[1400px]">
        <button onClick={() => navigate(-1)} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/50 hover:text-primary">← Back to topics</button>
      </div>
      <iframe title="Tungsten electron transfer interactive lesson" src="/tungsten-electron-transfer.html" className="block min-h-[calc(100vh-64px)] w-full rounded-2xl border-0" />
    </main>
  );
}
