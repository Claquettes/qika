import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { YLButton } from "../ui/YLButton";
import { api } from "../../services/api";

const REDS = new Set([
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
]);

/** Ordre européen sur la roue (sens horaire), 37 cases. */
const WHEEL_ORDER = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24,
  16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
] as const;

const STEP = 360 / WHEEL_ORDER.length;
const SPIN_MS = 3600;

function numColor(n: number): string {
  if (n === 0) return "#2a6b2a";
  return REDS.has(n) ? "#8a1e1a" : "#1a1a1a";
}

function numTextColor(n: number): string {
  return n === 0 ? "#6dbf9a" : "#f4ead3";
}

function wheelRotationDelta(prev: number, winIndex: number) {
  const targetRem = (((-(winIndex + 0.5) * STEP) % 360) + 360) % 360;
  const prevRem = ((prev % 360) + 360) % 360;
  const delta = (targetRem - prevRem + 360) % 360;
  const spins = 5 + Math.floor(Math.random() * 3);
  return spins * 360 + delta;
}

type Result = {
  number: number;
  color: string;
  selection: string;
  multiplier: number;
  dollarsWon: number;
  chipsBalance: number;
  dollarsBalance: number;
};

const BET_TYPES = [
  { key: "rouge", label: "Rouge", zh: "红", mult: "×2", col: "#8a1e1a" },
  { key: "noir", label: "Noir", zh: "黑", mult: "×2", col: "#1a1a1a" },
  { key: "pair", label: "Pair", zh: "偶", mult: "×2", col: "#4a6a8a" },
  { key: "impair", label: "Impair", zh: "奇", mult: "×2", col: "#4a6a8a" },
  { key: "1-18", label: "1–18", zh: "低", mult: "×2", col: "#5a4420" },
  { key: "19-36", label: "19–36", zh: "高", mult: "×2", col: "#5a4420" },
];

const QUICK_BETS = [5, 10, 25, 100];

export function RouletteGame() {
  const qc = useQueryClient();
  const [betType, setBetType] = useState<string>("rouge");
  const [betNumber, setBetNumber] = useState<string>("17");
  const [useNumber, setUseNumber] = useState(false);
  const [betChips, setBetChips] = useState(10);
  const [result, setResult] = useState<Result | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const mut = useMutation({
    mutationFn: async () => {
      const selection = useNumber ? betNumber : betType;
      const { data } = await api.post("/casino/play", {
        game: "ROULETTE",
        betChips,
        selection,
      });
      return data as Result;
    },
    onSuccess: (data) => {
      setSpinning(true);
      const wi = WHEEL_ORDER.findIndex((x) => x === data.number);
      const idx = wi >= 0 ? wi : 0;
      setRotation((prev) => prev + wheelRotationDelta(prev, idx));
      setTimeout(() => {
        setSpinning(false);
        setResult(data);
      }, SPIN_MS);
      void qc.invalidateQueries({ queryKey: ["casino-wallet"] });
    },
  });

  const won = result && result.multiplier > 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div
        style={{
          position: "relative",
          width: "min(100%, 280px)",
          aspectRatio: "1",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 6,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 4,
            width: 0,
            height: 0,
            borderLeft: "9px solid transparent",
            borderRight: "9px solid transparent",
            borderTop: "14px solid #f0c674",
            filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.6))",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "6% 6% 10% 6%",
            borderRadius: "50%",
            border: "2px solid rgba(212,162,76,0.45)",
            boxShadow: "inset 0 0 24px rgba(0,0,0,0.45)",
            background: "radial-gradient(circle at 45% 40%, #2a1818, #0b0706 72%)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? `transform ${SPIN_MS}ms cubic-bezier(0.18, 0.85, 0.12, 1)`
                : "none",
            }}
          >
            {WHEEL_ORDER.map((n, i) => {
              const ang = i * STEP + STEP / 2;
              return (
                <div
                  key={`${n}-${i}`}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 0,
                    height: 0,
                    transform: `rotate(${ang}deg) translateY(-42%)`,
                    transformOrigin: "center center",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: -13,
                      top: -10,
                      width: 26,
                      height: 20,
                      borderRadius: 3,
                      background: numColor(n),
                      border: "1px solid rgba(0,0,0,0.35)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: n >= 10 ? 9 : 10,
                      fontWeight: 700,
                      color: numTextColor(n),
                      fontFamily: "var(--f-mono), monospace",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.5)",
                    }}
                  >
                    {n}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div
          className="yl-caps"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            textAlign: "center",
            fontSize: 9,
            color: "#5c4e33",
          }}
        >
          Bille au sommet · roue européenne
        </div>
      </div>

      {spinning && (
        <div className="yl-caps" style={{ textAlign: "center", color: "#8a7953", fontSize: 11 }}>
          La roue tourne…
        </div>
      )}

      <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr repeat(12, minmax(22px, 1fr))",
            gap: 3,
            minWidth: 280,
          }}
        >
          <div
            style={{
              gridRow: "1 / 4",
              background: "#2a6b2a",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6dbf9a",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              border:
                useNumber && betNumber === "0"
                  ? "2px solid #f0c674"
                  : "1px solid rgba(212,162,76,0.2)",
            }}
            onClick={() => {
              setUseNumber(true);
              setBetNumber("0");
            }}
          >
            0
          </div>
          {[3, 2, 1].map((row) =>
            Array.from({ length: 12 }, (_, col) => {
              const n = col * 3 + row;
              const isResult = result && result.number === n;
              return (
                <div
                  key={n}
                  onClick={() => {
                    setUseNumber(true);
                    setBetNumber(String(n));
                  }}
                  style={{
                    background: numColor(n),
                    color: numTextColor(n),
                    textAlign: "center",
                    padding: "6px 0",
                    fontSize: 11,
                    borderRadius: 2,
                    cursor: "pointer",
                    fontWeight: 600,
                    border:
                      (useNumber && betNumber === String(n)) || isResult
                        ? `2px solid ${isResult ? (won ? "#6dbf9a" : "#c8332c") : "#f0c674"}`
                        : "1px solid rgba(255,255,255,0.08)",
                    transform: isResult ? "scale(1.1)" : "scale(1)",
                    transition: "transform 300ms",
                    boxShadow: isResult
                      ? `0 0 12px ${won ? "#6dbf9a" : "#c8332c"}`
                      : "none",
                  }}
                >
                  {n}
                </div>
              );
            }),
          )}
        </div>
      </div>

      <div>
        <div className="yl-caps" style={{ color: "#8a7953", marginBottom: 8 }}>
          Type de mise
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
            gap: 8,
          }}
        >
          {BET_TYPES.map((bt) => (
            <button
              key={bt.key}
              type="button"
              onClick={() => {
                setBetType(bt.key);
                setUseNumber(false);
              }}
              style={{
                padding: "10px 8px",
                background:
                  !useNumber && betType === bt.key
                    ? `linear-gradient(180deg, ${bt.col}, ${bt.col}cc)`
                    : "rgba(11,7,6,0.6)",
                border:
                  !useNumber && betType === bt.key
                    ? "1px solid rgba(212,162,76,0.5)"
                    : "1px solid rgba(212,162,76,0.2)",
                borderRadius: 2,
                cursor: "pointer",
                color: "#f4ead3",
                fontFamily: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <span
                className="yl-zh"
                style={{ fontSize: 16, color: "#f0c674" }}
              >
                {bt.zh}
              </span>
              <span className="yl-caps" style={{ fontSize: 9 }}>
                {bt.label}
              </span>
              <span style={{ color: "#d4a24c", fontSize: 10 }}>{bt.mult}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setUseNumber(true);
            }}
            style={{
              padding: "10px 8px",
              background: useNumber
                ? "rgba(212,162,76,0.15)"
                : "rgba(11,7,6,0.6)",
              border: useNumber
                ? "1px solid rgba(212,162,76,0.5)"
                : "1px solid rgba(212,162,76,0.2)",
              borderRadius: 2,
              cursor: "pointer",
              color: "#f4ead3",
              fontFamily: "inherit",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <span className="yl-zh" style={{ fontSize: 16, color: "#f0c674" }}>
              数
            </span>
            <span className="yl-caps" style={{ fontSize: 9 }}>
              Numéro
            </span>
            <span style={{ color: "#d4a24c", fontSize: 10 }}>×36</span>
          </button>
        </div>
        {useNumber && (
          <div style={{ marginTop: 8 }}>
            <input
              type="number"
              min={0}
              max={36}
              value={betNumber}
              onChange={(e) => setBetNumber(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px",
                background: "rgba(11,7,6,0.8)",
                border: "1px solid rgba(212,162,76,0.4)",
                color: "#f0c674",
                fontFamily: "var(--f-mono)",
                borderRadius: 2,
                outline: "none",
                fontSize: 16,
              }}
            />
          </div>
        )}
      </div>

      <div>
        <div className="yl-caps" style={{ color: "#8a7953", marginBottom: 8 }}>
          Mise · Jetons
        </div>
        <div
          style={{
            display: "flex",
            gap: 6,
            marginBottom: 8,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {QUICK_BETS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setBetChips(v)}
              style={{
                padding: "6px 10px",
                borderRadius: 2,
                cursor: "pointer",
                background:
                  betChips === v ? "rgba(212,162,76,0.2)" : "rgba(11,7,6,0.6)",
                border:
                  betChips === v
                    ? "1px solid rgba(212,162,76,0.6)"
                    : "1px solid rgba(212,162,76,0.2)",
                color: "#f0c674",
                fontFamily: "var(--f-mono)",
                fontSize: 12,
              }}
            >
              {v}
            </button>
          ))}
          <input
            type="number"
            min={1}
            value={betChips}
            onChange={(e) => setBetChips(Number(e.target.value))}
            style={{
              flex: "1 1 120px",
              minWidth: 80,
              padding: "6px 10px",
              background: "rgba(11,7,6,0.8)",
              border: "1px solid rgba(212,162,76,0.3)",
              color: "#f0c674",
              fontFamily: "var(--f-mono)",
              borderRadius: 2,
              outline: "none",
            }}
          />
        </div>
      </div>

      <YLButton
        kind="red"
        size="lg"
        type="button"
        disabled={mut.isPending || spinning}
        onClick={() => {
          setResult(null);
          mut.mutate();
        }}
        style={{ justifyContent: "center" }}
      >
        {spinning
          ? "Roulette…"
          : mut.isPending
            ? "Tirage…"
            : "Lancer la Roulette"}
      </YLButton>

      {result && !spinning && (
        <div
          style={{
            padding: 20,
            textAlign: "center",
            background: won ? "rgba(74,157,124,0.15)" : "rgba(200,51,44,0.12)",
            border: `1px solid ${won ? "rgba(74,157,124,0.4)" : "rgba(200,51,44,0.3)"}`,
            borderRadius: 2,
            animation: "yl-fadeup 300ms var(--ease-out)",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              margin: "0 auto 12px",
              background:
                result.color === "red"
                  ? "#8a1e1a"
                  : result.color === "black"
                    ? "#1a1a1a"
                    : "#2a6b2a",
              border: "3px solid rgba(212,162,76,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
              color: "#f4ead3",
              boxShadow: won ? "0 0 20px rgba(212,162,76,0.5)" : "none",
            }}
          >
            {result.number}
          </div>
          <div
            className="yl-caps"
            style={{
              color: won ? "#6dbf9a" : "#c8332c",
              fontSize: 13,
              marginBottom: 4,
            }}
          >
            {won ? `+$${result.dollarsWon.toFixed(2)} — Gagné !` : "Perdu"}
          </div>
          <div style={{ color: "#8a7953", fontSize: 11 }}>
            {result.color} · {result.chipsBalance} jetons · $
            {Number(result.dollarsBalance).toFixed(2)}
          </div>
        </div>
      )}
    </div>
  );
}
