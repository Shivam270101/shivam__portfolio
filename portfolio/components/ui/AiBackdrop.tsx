/** Decorative neural-mesh & vector-token SVG backdrop for the #top hero section. */
export default function AiBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className="ai-backdrop-svg h-full w-full"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="neural-grad-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
            <stop offset="55%" stopColor="var(--wire)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--mint)" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="neural-grad-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--wire)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--spark)" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--wire)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--wire)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Synaptic connections across layers */}
        <g stroke="url(#neural-grad-a)" strokeWidth="1.2">
          <path d="M90 140 C 260 120, 310 260, 480 220 S 760 130, 960 210 S 1220 340, 1360 190" />
          <path d="M60 360 C 240 310, 360 440, 560 360 S 820 260, 1020 380 S 1240 460, 1390 350" />
          <path d="M120 560 C 300 500, 420 590, 620 490 S 900 420, 1110 520 S 1280 580, 1380 510" />
          <path d="M260 90 L 480 220 L 560 360 L 620 490" />
          <path d="M480 220 L 740 160 L 960 210 L 1020 380 L 1110 520" />
          <path d="M740 160 L 840 340 L 1020 380 L 1220 270" />
        </g>

        {/* Animated data-pulse paths */}
        <g stroke="url(#neural-grad-b)" strokeWidth="1.6" className="neural-signal">
          <path d="M90 140 C 260 120, 310 260, 480 220 S 760 130, 960 210 S 1220 340, 1360 190" />
          <path d="M60 360 C 240 310, 360 440, 560 360 S 820 260, 1020 380 S 1240 460, 1390 350" />
        </g>

        {/* Neural nodes & ambient halos */}
        {[
          { cx: 90, cy: 140, r: 4, color: "var(--accent)" },
          { cx: 260, cy: 90, r: 3.5, color: "var(--wire)" },
          { cx: 480, cy: 220, r: 5, color: "var(--wire)", halo: true },
          { cx: 560, cy: 360, r: 4.5, color: "var(--accent)" },
          { cx: 620, cy: 490, r: 4, color: "var(--mint)" },
          { cx: 740, cy: 160, r: 4.5, color: "var(--spark)" },
          { cx: 840, cy: 340, r: 4, color: "var(--wire)" },
          { cx: 960, cy: 210, r: 5.5, color: "var(--accent)", halo: true },
          { cx: 1020, cy: 380, r: 5, color: "var(--wire)", halo: true },
          { cx: 1110, cy: 520, r: 4, color: "var(--spark)" },
          { cx: 1220, cy: 270, r: 4.5, color: "var(--mint)" },
          { cx: 1360, cy: 190, r: 4, color: "var(--wire)" },
        ].map((node, idx) => (
          <g key={idx}>
            {node.halo && (
              <circle cx={node.cx} cy={node.cy} r="28" fill="url(#node-glow)" />
            )}
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill={node.color}
              opacity="0.75"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r + 5}
              stroke={node.color}
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          </g>
        ))}

        {/* Subtle AI vector/inference telemetry labels */}
        <g
          fill="var(--muted-dim)"
          fontFamily="monospace"
          fontSize="11"
          opacity="0.45"
        >
          <text x="72" y="122">embed[1536]</text>
          <text x="456" y="202">attn_head:08</text>
          <text x="716" y="142">rag_ctx:top_k</text>
          <text x="932" y="190">llama3:8b</text>
          <text x="992" y="408">spring_ai::chat</text>
          <text x="1194" y="252">tokens/s</text>
        </g>
      </svg>

      {/* Bottom fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}
