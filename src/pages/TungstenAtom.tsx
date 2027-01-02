import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/components/ThemeContext";

export default function TungstenAtom() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage({ type: "umtech-theme", theme }, window.location.origin);
  }, [theme]);

  return (
    <main className="min-h-screen bg-background px-2 py-3 text-foreground transition-colors duration-500 md:px-4">
      <div className="mx-auto mb-3 flex max-w-[1400px] items-center justify-between gap-3">
        <button onClick={() => navigate(-1)} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/50 hover:text-primary">← Back to topics</button>
        <span className="rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-medium text-muted-foreground">Theme synced with Electrostatics</span>
      </div>
      <iframe ref={iframeRef} title="Tungsten electron transfer interactive lesson" src={`/tungsten-electron-transfer.html?theme=${theme}`} className="block min-h-[calc(100vh-64px)] w-full rounded-2xl border-0" />
    </main>
  );
}
