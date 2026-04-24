import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { YLButton } from "../ui/YLButton";
import { api } from "../../services/api";

type Card = { s: string; v: string };
type Result = {
  playerCards: Card[];
  dealerCards: Card[];
  playerTotal: number;
  dealerTotal: number;
  pBust: boolean;
  dBust: boolean;
  pBJ: boolean;
  multiplier: number;
  dollarsWon: number;
  chipsBalance: number;
  dollarsBalance: number;
};

const QUICK_BETS = [5, 25, 50, 100];
const RED_SUITS = new Set(["♥", "♦"]);

function CardFace({
  card,
  faceDown = false,
}: {
  card: Card;
  faceDown?: boolean;
}) {
  const isRed = RED_SUITS.has(card.s);
  return (
    <div
      style={{
        width: 52,
        height: 76,
        borderRadius: 6,
        background: faceDown
          ? "linear-gradient(135deg, #1a0a0b 25%, #2b1214 50%, #1a0a0b 75%)"
          : "#f4ead3",
        border: faceDown
          ? "1px solid rgba(212,162,76,0.4)"
          : "1px solid #d4c396",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "4px 5px",
        boxShadow: "0 3px 8px rgba(0,0,0,0.4)",
        position: "relative",
        flexShrink: 0,
      }}
    >
      {faceDown ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            className="yl-zh"
            style={{ fontSize: 22, color: "rgba(212,162,76,0.4)" }}
          >
            牌
          </span>
        </div>
      ) : (
        <>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              lineHeight: 1,
              color: isRed ? "#8a1e1a" : "#1a1a1a",
            }}
          >
            <div>{card.v}</div>
            <div style={{ fontSize: 11 }}>{card.s}</div>
          </div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              lineHeight: 1,
              color: isRed ? "#8a1e1a" : "#1a1a1a",
              alignSelf: "flex-end",
              transform: "rotate(180deg)",
            }}
          >
            <div>{card.v}</div>
            <div style={{ fontSize: 11 }}>{card.s}</div>
          </div>
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              fontSize: 18,
              color: isRed ? "#8a1e1a" : "#1a1a1a",
              opacity: 0.15,
            }}
          >
            {card.s}
          </div>
        </>
      )}
    </div>
  );
}

function Hand({
  cards,
  label,
  total,
  bust,
  bj,
  revealed = true,
}: {
  cards: Card[];
  label: string;
  zh: string;
  total: number;
  bust?: boolean;
  bj?: boolean;
  revealed?: boolean;
}) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 8,
          marginBottom: 10,
        }}
      >
        <span className="yl-caps" style={{ color: "#8a7953", fontSize: 10 }}>
          {label}
        </span>
        {revealed && (
          <span
            className="yl-mono"
            style={{
              color: bust ? "#c8332c" : bj ? "#f0c674" : "#f4ead3",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {bust ? "Bust !" : bj ? "Blackjack !" : total}
          </span>
        )}
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {cards.map((c, i) => (
          <CardFace key={i} card={c} faceDown={!revealed && i === 0} />
        ))}
      </div>
    </div>
  );
}

export function BlackjackGame() {
  const qc = useQueryClient();
  const [betChips, setBetChips] = useState(25);
  const [result, setResult] = useState<Result | null>(null);
  const [dealing, setDealing] = useState(false);

  const mut = useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/casino/play", {
        game: "BLACKJACK",
        betChips,
      });
      return data as Result;
    },
    onSuccess: (data) => {
      setDealing(true);
      setTimeout(() => {
        setDealing(false);
        setResult(data);
      }, 800);
      void qc.invalidateQueries({ queryKey: ["casino-wallet"] });
    },
  });

  const won = result && result.multiplier > 0;
  const push = result && result.multiplier === 1;

  const outcomeLabel = () => {
    if (!result) return "";
    if (result.pBJ) return "Blackjack ! ×2.5";
    if (result.pBust) return "Perdu — dépassé 21";
    if (result.dBust) return "Gagné — croupier bust !";
    if (push) return "Égalité — mise remboursée";
    if (result.playerTotal > result.dealerTotal) return "Gagné !";
    return "Perdu";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Table */}
      <div
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(20,80,40,0.9), rgba(10,40,20,0.95))",
          border: "2px solid rgba(212,162,76,0.3)",
          borderRadius: 8,
          padding: 20,
          minHeight: 260,
        }}
      >
        {/* Dealer */}
        <div style={{ marginBottom: 20 }}>
          <div
            className="yl-caps"
            style={{
              color: "rgba(212,162,76,0.5)",
              marginBottom: 8,
              fontSize: 9,
            }}
          >
            Croupier{" "}
            <span className="yl-zh" style={{ fontSize: 12 }}>
              荷官
            </span>
          </div>
          {result && !dealing ? (
            <Hand
              cards={result.dealerCards}
              label="Croupier"
              zh="荷官"
              total={result.dealerTotal}
              bust={result.dBust}
              revealed
            />
          ) : result && dealing ? (
            <div style={{ display: "flex", gap: 6 }}>
              {result.dealerCards.map((c, i) => (
                <CardFace key={i} card={c} faceDown={i === 0} />
              ))}
            </div>
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <CardFace card={{ s: "?", v: "?" }} faceDown />
              <CardFace card={{ s: "?", v: "?" }} faceDown />
            </div>
          )}
        </div>

        <div
          style={{
            height: 1,
            background: "rgba(212,162,76,0.2)",
            margin: "12px 0",
          }}
        />

        {/* Player */}
        <div>
          <div
            className="yl-caps"
            style={{
              color: "rgba(212,162,76,0.5)",
              marginBottom: 8,
              fontSize: 9,
            }}
          >
            Vous{" "}
            <span className="yl-zh" style={{ fontSize: 12 }}>
              玩家
            </span>
          </div>
          {result ? (
            <Hand
              cards={result.playerCards}
              label="Vous"
              zh="玩家"
              total={result.playerTotal}
              bust={result.pBust}
              bj={result.pBJ}
              revealed
            />
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <CardFace card={{ s: "?", v: "?" }} faceDown />
              <CardFace card={{ s: "?", v: "?" }} faceDown />
            </div>
          )}
        </div>
      </div>

      {/* Result banner */}
      {result && !dealing && (
        <div
          style={{
            padding: "12px 16px",
            textAlign: "center",
            background:
              won && !push
                ? "rgba(74,157,124,0.15)"
                : push
                  ? "rgba(212,162,76,0.1)"
                  : "rgba(200,51,44,0.12)",
            border: `1px solid ${won && !push ? "rgba(74,157,124,0.4)" : push ? "rgba(212,162,76,0.3)" : "rgba(200,51,44,0.3)"}`,
            borderRadius: 2,
            animation: "yl-fadeup 300ms var(--ease-out)",
          }}
        >
          <div
            className="yl-caps"
            style={{
              color: won && !push ? "#6dbf9a" : push ? "#f0c674" : "#c8332c",
              fontSize: 12,
              marginBottom: 4,
            }}
          >
            {outcomeLabel()}
          </div>
          {won && !push && (
            <div
              className="yl-mono"
              style={{ color: "#6dbf9a", fontSize: 18, fontWeight: 700 }}
            >
              +${result.dollarsWon.toFixed(2)}
            </div>
          )}
          <div style={{ color: "#8a7953", fontSize: 11, marginTop: 4 }}>
            {result.chipsBalance} jetons · $
            {Number(result.dollarsBalance).toFixed(2)}
          </div>
        </div>
      )}

      {/* Bet */}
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
        disabled={mut.isPending || dealing}
        onClick={() => {
          setResult(null);
          mut.mutate();
        }}
        style={{ justifyContent: "center" }}
      >
        {dealing
          ? "Distribution…"
          : mut.isPending
            ? "Chargement…"
            : result
              ? "Nouvelle donne"
              : "Distribuer les cartes"}
      </YLButton>
    </div>
  );
}
