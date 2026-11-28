export default function GrowthLoop() {
  return (
    <svg
      className="growth-graphic"
      viewBox="0 0 440 440"
      role="img"
      aria-label="Growth loop: Audit, Launch, Test and Scale, all leading to revenue"
    >
      <title>Audit, Launch, Test and Scale, all leading to Revenue</title>
      <defs>
        <linearGradient id="growth-hub-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#480ED8" />
          <stop offset="1" stopColor="#FF5914" />
        </linearGradient>
        <marker
          id="growth-arrowhead"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill="#FF5914" />
        </marker>
      </defs>

      <circle
        className="growth-dash"
        cx="220"
        cy="220"
        r="150"
        fill="none"
        stroke="#FF5914"
        strokeOpacity=".3"
        strokeWidth="2"
        strokeDasharray="3 9"
        strokeLinecap="round"
      />
      <g
        fill="none"
        stroke="#FF5914"
        strokeWidth="2.5"
        markerEnd="url(#growth-arrowhead)"
      >
        <path d="M262 90 A150 150 0 0 1 350 178" />
        <path d="M350 262 A150 150 0 0 1 262 350" />
        <path d="M178 350 A150 150 0 0 1 90 262" />
        <path d="M90 178 A150 150 0 0 1 178 90" />
      </g>

      <circle cx="220" cy="220" r="66" fill="url(#growth-hub-gradient)" />
      <text className="growth-title" x="220" y="222">Revenue</text>
      <text className="growth-caption" x="220" y="244">THE ONLY SCORE</text>

      <g className="growth-node">
        <circle cx="220" cy="70" r="40" />
        <text x="220" y="70">Audit</text>
      </g>
      <g className="growth-node">
        <circle cx="370" cy="220" r="40" />
        <text x="370" y="220">Launch</text>
      </g>
      <g className="growth-node">
        <circle cx="220" cy="370" r="40" />
        <text x="220" y="370">Test</text>
      </g>
      <g className="growth-node">
        <circle cx="70" cy="220" r="40" />
        <text x="70" y="220">Scale</text>
      </g>
    </svg>
  );
}
