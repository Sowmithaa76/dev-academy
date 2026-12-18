export default function CodeWindow() {
  return (
    <div className="overflow-hidden rounded-2xl border border-charcoal bg-charcoal text-cream shadow-xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-terracotta/90" />
          <span className="h-3 w-3 rounded-full bg-amber-warm/90" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-xs text-white/50">server.js</span>
        <span className="w-10" />
      </div>

      <pre className="overflow-x-auto p-6 font-mono text-xs leading-7 sm:text-sm">
        <code>
          <span className="text-white/40">{"// Your first backend route\n"}</span>
          <span className="text-amber-warm">import</span>{" "}
          <span className="text-white">express</span>{" "}
          <span className="text-amber-warm">from</span>{" "}
          <span className="text-emerald-400">&apos;express&apos;</span>;{"\n\n"}
          <span className="text-amber-warm">const</span>{" "}
          <span className="text-white">app</span> ={" "}
          <span className="text-white">express</span>();{"\n\n"}
          <span className="text-white">app</span>.
          <span className="text-amber-warm">get</span>(
          <span className="text-emerald-400">&apos;/&apos;</span>, (req, res) =&gt; {"{"}
          {"\n"}
          {"  "}res.<span className="text-amber-warm">json</span>({"{"}{" "}
          message:{" "}
          <span className="text-emerald-400">
            &apos;Hello, developer!&apos;
          </span>{" "}
          {"}"});{"\n"}
          {"}"});{"\n\n"}
          <span className="text-white">app</span>.
          <span className="text-amber-warm">listen</span>(
          <span className="text-emerald-400">3000</span>);{"\n"}
        </code>
      </pre>
    </div>
  );
}
