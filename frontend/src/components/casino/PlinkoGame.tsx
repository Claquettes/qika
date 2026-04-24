import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { YLButton } from "../ui/YLButton";
import { api } from "../../services/api";

const ROWS = 6;
const SLOTS = ROWS + 1; // 7 slots
const MULTS = [5, 2, 0.5, 0, 0.5, 2, 5];
const QUICK_BETS = [5, 10, 25, 50];

type Result = {
  path: string[];
  slot: number;
  multiplier: number;
  dollarsWon: number;
  chipsBalance: number;
  dollarsBalance: number;
};

function multColor(m: number): string {
  if (m >= 5) return "#f0c674";
  if (m >= 2) return "#d4a24c";
  if (m > 0) return "#8a7953";
  return "#4a1417";
}

export function PlinkoGame() {
  const qc = useQueryClient();
  const [betChips, setBetChips] = useState(10);
  const [result, setResult] = useState<Result | null>(null);
  const [ballRow, setBallRow] = useState<number>(-1); // -1 = not animating
  const [ballCol, setBallCol] = useState<number>(0); // column index (0 = leftmost of that row)

  const mut = useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/casino/play", {
        game: "PLINKO",
        betChips,
      });
      return data as Result;
    },
    onSuccess: (data) => {
      setResult(null);
      setBallRow(0);
      setBallCol(0);
      // Animate ball row by row following path
      let col = 0;
      data.path.forEach((dir, i) => {
        setTimeout(
          () => {
            if (dir === "R") col++;
            setBallRow(i + 1);
            setBallCol(col);
            if (i === data.path.length - 1) {
              setTimeout(() => {
                setBallRow(ROWS + 1); // slot row
                setResult(data);
              }, 500);
            }
          },
          (i + 1) * 450,
        );
      });
      void qc.invalidateQueries({ queryKey: ["casino-wallet"] });
    },
  });

  const isAnimating = ballRow >= 0 && !result;
  const won = result && result.multiplier > 0;

  // Build peg grid: row r has r+1 pegs
  // pegs centered, max ROWS pegs at bottom row
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Board */}
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(11,7,6,0.8), rgba(26,10,11,0.95))",
          border: "1px solid rgba(212,162,76,0.2)",
          borderRadius: 4,
          padding: "20px 16px",
        }}
      >
        <div
          className="yl-caps"
          style={{ color: "#8a7953", marginBottom: 14, textAlign: "center" }}
        >
          Plateau Plinko{" "}
          <span className="yl-zh" style={{ fontSize: 12 }}>
            弹珠盘
          </span>
        </div>

        {/* Peg rows */}
        {Array.from({ length: ROWS }, (_, row) => {
          const pegsInRow = row + 2;
          return (
            <div
              key={row}
              style={{
                display: "flex",
                justifyContent: "center",
                gap: `${(ROWS - row) * 8 + 12}px`,
                marginBottom: 14,
                position: "relative",
              }}
            >
              {Array.from({ length: pegsInRow }, (_, peg) => {
                // Ball is at this peg if ballRow === row+1 and ballCol maps here
                // ballCol is count of R's so far, peg index matches
                const isBall = ballRow === row + 1 && ballCol === peg;
                return (
                  <div
                    key={peg}
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: isBall ? "#f0c674" : "rgba(212,162,76,0.5)",
                      border: isBall
                        ? "2px solid #f0c674"
                        : "1px solid rgba(212,162,76,0.3)",
                      boxShadow: isBall
                        ? "0 0 12px rgba(240,198,116,0.8)"
                        : "none",
                      transition: "all 200ms",
                      flexShrink: 0,
                    }}
                  />
                );
              })}
            </div>
          );
        })}

        {/* Slots */}
        <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
          {MULTS.map((m, i) => {
            const isResult = result && result.slot === i;
            const isBallHere =
              ballRow === ROWS + 1 && result && result.slot === i;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "8px 2px",
                  background: isResult
                    ? `rgba(${m >= 2 ? "212,162,76" : m > 0 ? "138,105,51" : "74,20,23"},0.3)`
                    : "rgba(11,7,6,0.6)",
                  border: isResult
                    ? `1px solid ${m >= 2 ? "rgba(212,162,76,0.7)" : m > 0 ? "rgba(138,105,51,0.5)" : "rgba(74,20,23,0.5)"}`
                    : "1px solid rgba(212,162,76,0.15)",
                  borderRadius: 2,
                  boxShadow: isBallHere
                    ? "0 0 16px rgba(240,198,116,0.6)"
                    : "none",
                  transition: "all 300ms",
                }}
              >
                <div
                  className="yl-mono"
                  style={{ fontSize: 10, color: multColor(m), fontWeight: 700 }}
                >
                  {m}×
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Result */}
      {result && (
        <div
          style={{
            padding: "12px 16px",
            textAlign: "center",
            background: won ? "rgba(74,157,124,0.15)" : "rgba(200,51,44,0.12)",
            border: `1px solid ${won ? "rgba(74,157,124,0.4)" : "rgba(200,51,44,0.3)"}`,
            borderRadius: 2,
            animation: "yl-fadeup 300ms var(--ease-out)",
          }}
        >
          <div
            className="yl-caps"
            style={{ color: won ? "#6dbf9a" : "#c8332c", marginBottom: 4 }}
          >
            {won
              ? `×${result.multiplier} — +$${result.dollarsWon.toFixed(2)}`
              : "Perdu"}
          </div>
          <div style={{ color: "#8a7953", fontSize: 11 }}>
            {result.chipsBalance} jetons · $
            {Number(result.dollarsBalance).toFixed(2)}
          </div>
        </div>
      )}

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
                padding: "6px 12px",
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
        </div>
        <input
          type="number"
          min={1}
          value={betChips}
          onChange={(e) => setBetChips(Number(e.target.value))}
          style={{
            width: "100%",
            padding: "8px 12px",
            background: "rgba(11,7,6,0.8)",
            border: "1px solid rgba(212,162,76,0.3)",
            color: "#f0c674",
            fontFamily: "var(--f-mono)",
            borderRadius: 2,
            outline: "none",
          }}
        />
      </div>

      <YLButton
        kind="gold"
        size="lg"
        type="button"
        disabled={mut.isPending || isAnimating}
        onClick={() => mut.mutate()}
        style={{ justifyContent: "center" }}
      >
        {isAnimating
          ? "Bille en chute…"
          : mut.isPending
            ? "Lancement…"
            : "Lâcher la bille"}
      </YLButton>
    </div>
  );
}
