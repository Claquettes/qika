import { useId } from "react";

type Props = {
  variant?: "page" | "inline";
  label?: string;
};

export function YLLoader({ variant = "page", label }: Props) {
  const id = useId().replace(/:/g, "");
  const gradId = `loader-g-${id}`;

  const spinner = (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Rotating outer ring */}
      <svg
        width={56}
        height={56}
        viewBox="0 0 56 56"
        style={{
          animation: "yl-spin-slow 2s linear infinite",
          position: "absolute",
        }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0c674" stopOpacity="0" />
            <stop offset="40%" stopColor="#f0c674" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#d4a24c" stopOpacity="1" />
          </linearGradient>
        </defs>
        <circle
          cx="28"
          cy="28"
          r="24"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeDasharray="100 52"
          strokeLinecap="round"
        />
        {/* Corner marks */}
        <line
          x1="28"
          y1="2"
          x2="28"
          y2="6"
          stroke="#d4a24c"
          strokeWidth="1"
          opacity="0.5"
        />
        <line
          x1="54"
          y1="28"
          x2="50"
          y2="28"
          stroke="#d4a24c"
          strokeWidth="1"
          opacity="0.5"
        />
        <line
          x1="28"
          y1="54"
          x2="28"
          y2="50"
          stroke="#d4a24c"
          strokeWidth="1"
          opacity="0.5"
        />
        <line
          x1="2"
          y1="28"
          x2="6"
          y2="28"
          stroke="#d4a24c"
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>

      {/* Inner Chinese character */}
      <div
        style={{
          width: 40,
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Noto Serif SC', serif",
          fontWeight: 700,
          fontSize: 20,
          color: "#d4a24c",
          animation: "yl-pulse-gold 2s ease-in-out infinite",
          letterSpacing: 0,
        }}
      >
        龙
      </div>
    </div>
  );

  if (variant === "inline") {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "16px 0",
          color: "#8a7953",
        }}
      >
        <div
          style={{ transform: "scale(0.6)", transformOrigin: "left center" }}
        >
          {spinner}
        </div>
        <span
          className="yl-caps"
          style={{ fontSize: 10, letterSpacing: "0.2em" }}
        >
          {label ?? "Chargement…"}
        </span>
      </div>
    );
  }

  return (
    <div
      className="yl-root yl-bg-velvet"
      style={{
        width: "100%",
        flex: 1,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
      }}
    >
      {spinner}
      {label !== null && (
        <div
          className="yl-caps"
          style={{
            color: "#5c4e33",
            letterSpacing: "0.25em",
            fontSize: 10,
            marginTop: 4,
          }}
        >
          {label ?? "Chargement…"}
        </div>
      )}
    </div>
  );
}
