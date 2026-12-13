/**
 * Zero-dependency stand-in for the WebGL scene.
 *
 * Pure SVG + CSS so it paints on the first frame on any device, including
 * browsers with WebGL disabled by policy. Visually consistent with the 3D
 * version: concentric wireframe shells, an amber core, topology nodes.
 */
export default function ShieldFallback() {
  const rings = [
    { r: 132, opacity: 0.28, stroke: "#991B1B" },
    { r: 104, opacity: 0.2, stroke: "#DC2626" },
    { r: 74, opacity: 0.14, stroke: "#DC2626" },
  ];

  /* Fixed node ring so the markup is deterministic. */
  const nodes = Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2;
    const radius = i % 2 === 0 ? 132 : 104;
    return {
      x: 160 + Math.cos(angle) * radius,
      y: 160 + Math.sin(angle) * radius,
      key: i,
    };
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 320 320"
        className="h-full max-h-[460px] w-full max-w-[460px] opacity-90"
        role="presentation"
      >
        <defs>
          <radialGradient id="fb-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#D97706" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="fb-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#991B1B" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#08090C" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="160" cy="160" r="155" fill="url(#fb-glow)" />

        {rings.map((ring) => (
          <circle
            key={ring.r}
            cx="160"
            cy="160"
            r={ring.r}
            fill="none"
            stroke={ring.stroke}
            strokeOpacity={ring.opacity}
            strokeWidth="1"
          />
        ))}

        {/* Meridians, to echo the wireframe sphere */}
        {[0, 45, 90, 135].map((deg) => (
          <ellipse
            key={deg}
            cx="160"
            cy="160"
            rx="132"
            ry="44"
            fill="none"
            stroke="#DC2626"
            strokeOpacity="0.12"
            strokeWidth="1"
            transform={`rotate(${deg} 160 160)`}
          />
        ))}

        {/* Topology links */}
        {nodes.map((node, i) => {
          const next = nodes[(i + 3) % nodes.length];
          return (
            <line
              key={`l-${node.key}`}
              x1={node.x}
              y1={node.y}
              x2={next.x}
              y2={next.y}
              stroke="#DC2626"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <circle
            key={`n-${node.key}`}
            cx={node.x}
            cy={node.y}
            r="2"
            fill="#D97706"
            fillOpacity="0.75"
          />
        ))}

        <circle cx="160" cy="160" r="44" fill="url(#fb-core)" />
        <circle
          cx="160"
          cy="160"
          r="18"
          fill="#D97706"
          fillOpacity="0.55"
          stroke="#FBBF24"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
