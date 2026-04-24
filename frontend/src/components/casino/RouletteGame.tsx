import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { YLButton } from "../ui/YLButton";
import { api } from "../../services/api";

const REDS = new Set([
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
]);

function numColor(n: number): string {
  if (n === 0) return "#2a6b2a";
  return REDS.has(n) ? "#8a1e1a" : "#1a1a1a";
}

function numTextColor(n: number): string {
  return n === 0 ? "#6dbf9a" : REDS.has(n) ? "#f4ead3" : "#f4ead3";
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
      setTimeout(() => {
        setSpinning(false);
        setResult(data);
      }, 1200);
      void qc.invalidateQueries({ queryKey: ["casino-wallet"] });
    },
  });

  const won = result && result.multiplier > 0;
  const grid = [0, ...Array.from({ length: 36 }, (_, i) => i + 1)];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Number grid */}
      <div>
        <div className="yl-caps" style={{ color: "#8a7953", marginBottom: 8 }}>
          Table · Numéros
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr repeat(12, 1fr)",
            gap: 3,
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

      {/* Bet type buttons */}
      <div>
        <div className="yl-caps" style={{ color: "#8a7953", marginBottom: 8 }}>
          Type de mise
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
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

      {/* Mise */}
      <div>
        <div className="yl-caps" style={{ color: "#8a7953", marginBottom: 8 }}>
          Mise · Jetons
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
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
              flex: 1,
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
        onClick={() => mut.mutate()}
        style={{ justifyContent: "center" }}
      >
        {spinning ? "···" : mut.isPending ? "Tirage…" : "Lancer la Roulette"}
      </YLButton>

      {/* Result */}
      {spinning && (
        <div style={{ textAlign: "center", padding: 20 }}>
          <div
            className="yl-zh"
            style={{
              fontSize: 48,
              color: "#d4a24c",
              animation: "yl-spin-slow 0.4s linear infinite",
            }}
          >
            轮
          </div>
        </div>
      )}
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
