import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { YLButton } from "../ui/YLButton";
import { api } from "../../services/api";

const SYMBOLS = ["龙", "金", "🏮", "竹", "鱼"];
const QUICK_BETS = [5, 10, 25, 50];
const REEL_STRIP = [...SYMBOLS, ...SYMBOLS, ...SYMBOLS]; // repeat for seamless scroll

type Result = {
  roll: string[];
  multiplier: number;
  dollarsWon: number;
  chipsBalance: number;
  dollarsBalance: number;
};

function Reel({
  symbol,
  spinning,
  delay = 0,
}: {
  symbol: string;
  spinning: boolean;
  delay?: number;
}) {
  const symbols = [...SYMBOLS, symbol]; // ensure target is in strip
  return (
    <div
      style={{
        width: 70,
        height: 80,
        overflow: "hidden",
        background:
          "linear-gradient(180deg, rgba(11,7,6,0.9), rgba(26,10,11,0.95))",
        border: "1px solid rgba(212,162,76,0.3)",
        borderRadius: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Top/bottom fade */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 20,
          background: "linear-gradient(180deg, rgba(11,7,6,0.8), transparent)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 20,
          background: "linear-gradient(0deg, rgba(11,7,6,0.8), transparent)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          fontSize: 36,
          lineHeight: 1,
          fontFamily: "'Noto Serif SC', serif",
          animation: spinning
            ? `yl-slot-spin 0.15s linear infinite`
            : undefined,
          animationDelay: `${delay}ms`,
          transition: spinning ? undefined : "none",
        }}
      >
        {spinning
          ? SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
          : symbol}
      </div>
    </div>
  );
}

export function SlotsGame() {
  const qc = useQueryClient();
  const [betChips, setBetChips] = useState(10);
  const [result, setResult] = useState<Result | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [displayReels, setDisplayReels] = useState(["龙", "龙", "龙"]);
  const spinInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const mut = useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/casino/play", {
        game: "SLOTS",
        betChips,
      });
      return data as Result;
    },
    onSuccess: (data) => {
      setResult(null);
      setSpinning(true);
      // Randomize display during spin
      spinInterval.current = setInterval(() => {
        setDisplayReels(SYMBOLS.sort(() => Math.random() - 0.5).slice(0, 3));
      }, 120);
      // Stop reels one by one
      setTimeout(() => {
        setDisplayReels((prev) => [data.roll[0], prev[1], prev[2]]);
        clearInterval(spinInterval.current!);
        spinInterval.current = setInterval(() => {
          setDisplayReels((prev) => [
            data.roll[0],
            SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
            SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          ]);
        }, 120);
      }, 900);
      setTimeout(() => {
        setDisplayReels((prev) => [data.roll[0], data.roll[1], prev[2]]);
        clearInterval(spinInterval.current!);
        spinInterval.current = setInterval(() => {
          setDisplayReels([
            data.roll[0],
            data.roll[1],
            SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          ]);
        }, 120);
      }, 1500);
      setTimeout(() => {
        clearInterval(spinInterval.current!);
        setDisplayReels(data.roll);
        setSpinning(false);
        setResult(data);
        void qc.invalidateQueries({ queryKey: ["casino-wallet"] });
      }, 2100);
    },
  });

  useEffect(
    () => () => {
      if (spinInterval.current) clearInterval(spinInterval.current);
    },
    [],
  );

  const won = result && result.multiplier > 0;
  const jackpot = result && result.multiplier >= 5;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Machine */}
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(43,18,20,0.9), rgba(26,10,11,0.98))",
          border: "2px solid rgba(212,162,76,0.3)",
          borderRadius: 8,
          padding: 24,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <div
            className="yl-zh"
            style={{ fontSize: 11, color: "#8a7953", letterSpacing: "0.2em" }}
          >
            老虎机
          </div>
        </div>

        {/* Pay table */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            marginBottom: 20,
            fontSize: 10,
          }}
        >
          <div style={{ color: "#f0c674" }}>3 identiques → ×5</div>
          <div style={{ color: "#d4a24c" }}>2 identiques → ×1.5</div>
          <div style={{ color: "#8a7953" }}>Aucun → ×0</div>
        </div>

        {/* Reels */}
        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            marginBottom: 16,
          }}
        >
          {displayReels.map((sym, i) => (
            <Reel key={i} symbol={sym} spinning={spinning} delay={i * 80} />
          ))}
        </div>

        {/* Win line indicator */}
        <div
          style={{
            height: 2,
            background: spinning
              ? "rgba(212,162,76,0.3)"
              : jackpot
                ? "#f0c674"
                : won
                  ? "rgba(212,162,76,0.4)"
                  : "rgba(212,162,76,0.15)",
            transition: "all 300ms",
            boxShadow: jackpot ? "0 0 12px rgba(212,162,76,0.6)" : "none",
            borderRadius: 1,
          }}
        />

        {/* Result flash */}
        {result && !spinning && (
          <div
            style={{
              textAlign: "center",
              marginTop: 16,
              animation: "yl-fadeup 300ms var(--ease-out)",
            }}
          >
            {jackpot ? (
              <div
                className="yl-zh"
                style={{
                  fontSize: 28,
                  color: "#f0c674",
                  animation: "yl-pulse-gold 1s ease-in-out infinite",
                }}
              >
                大奖！
              </div>
            ) : won ? (
              <div
                className="yl-caps"
                style={{ color: "#d4a24c", fontSize: 11 }}
              >
                Combinaison !
              </div>
            ) : (
              <div
                className="yl-caps"
                style={{ color: "#5c4e33", fontSize: 10 }}
              >
                Perdu
              </div>
            )}
          </div>
        )}
      </div>

      {/* Result banner */}
      {result && !spinning && (
        <div
          style={{
            padding: "12px 16px",
            textAlign: "center",
            background: won ? "rgba(74,157,124,0.15)" : "rgba(200,51,44,0.1)",
            border: `1px solid ${won ? "rgba(74,157,124,0.4)" : "rgba(200,51,44,0.2)"}`,
            borderRadius: 2,
            animation: "yl-fadeup 300ms var(--ease-out)",
          }}
        >
          {won ? (
            <div
              className="yl-mono"
              style={{
                color: "#6dbf9a",
                fontSize: 18,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              +${result.dollarsWon.toFixed(2)}
            </div>
          ) : (
            <div
              className="yl-caps"
              style={{ color: "#c8332c", marginBottom: 4 }}
            >
              Aucune combinaison
            </div>
          )}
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
        kind="red"
        size="lg"
        type="button"
        disabled={mut.isPending || spinning}
        onClick={() => mut.mutate()}
        style={{ justifyContent: "center" }}
      >
        {spinning ? "Rotation…" : "🎰 Lancer"}
      </YLButton>

      <style>{`
        @keyframes yl-slot-spin {
          0% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
