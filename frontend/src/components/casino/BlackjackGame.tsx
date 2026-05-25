import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { YLButton } from "../ui/YLButton";
import { api } from "../../services/api";
import type { Card } from "../../types/casino";
import { BetSelector, maxUnlockedBet } from "./BetSelector";
import { useCasinoWallet } from "./useCasinoWallet";

const RED_SUITS = new Set(["♥", "♦"]);

type BlackjackStatus =
  | "PLAYER_TURN"
  | "PLAYER_BUST"
  | "PLAYER_STAND"
  | "PLAYER_BJ"
  | "RESOLVED";

type ServerState = {
  sessionId: string;
  status: BlackjackStatus;
  playerCards: Card[];
  dealerCards: (Card | null)[];
  playerTotal: number;
  dealerTotal?: number;
  pBust?: boolean;
  dBust?: boolean;
  pBJ?: boolean;
  multiplier?: number;
  dollarsWon?: number;
  chipsBalance: number;
  dollarsBalance: number;
};

function CardFace({
  card,
  faceDown = false,
}: {
  card: Card | null;
  faceDown?: boolean;
}) {
  const isRed = card ? RED_SUITS.has(card.s) : false;
  return (
    <div
      style={{
        width: 52,
        height: 76,
        borderRadius: 6,
        background:
          faceDown || !card
            ? "linear-gradient(135deg, #1a0a0b 25%, #2b1214 50%, #1a0a0b 75%)"
            : "#f4ead3",
        border:
          faceDown || !card
            ? "1px solid rgba(212,162,76,0.4)"
            : "1px solid #d4c396",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "4px 5px",
        boxShadow: "0 3px 8px rgba(0,0,0,0.4)",
        position: "relative",
        flexShrink: 0,
        transformStyle: "preserve-3d",
      }}
    >
      {faceDown || !card ? (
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

export function BlackjackGame() {
  const qc = useQueryClient();
  const walletQ = useCasinoWallet();
  const pointsTotal = walletQ.data?.pointsTotal ?? 0;
  const [betChips, setBetChips] = useState(25);
  const [state, setState] = useState<ServerState | null>(null);
  const [dealingKey, setDealingKey] = useState(0);

  // Clamp bet to currently unlocked max when level changes.
  useEffect(() => {
    const max = maxUnlockedBet(pointsTotal);
    if (betChips > max) setBetChips(max);
  }, [pointsTotal, betChips]);

  const startMut = useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/casino/blackjack/start", { betChips });
      return data as ServerState;
    },
    onSuccess: (data) => {
      setState(data);
      setDealingKey((k) => k + 1);
      void qc.invalidateQueries({ queryKey: ["casino-wallet"] });
    },
  });

  const actMut = useMutation({
    mutationFn: async (action: "HIT" | "STAND") => {
      if (!state) throw new Error("No active session");
      const { data } = await api.post("/casino/blackjack/action", {
        sessionId: state.sessionId,
        action,
      });
      return data as ServerState;
    },
    onSuccess: (data) => {
      setState(data);
      if (data.status === "RESOLVED") {
        void qc.invalidateQueries({ queryKey: ["casino-wallet"] });
      }
    },
  });

  const resolved = state?.status === "RESOLVED";
  const playerTurn = state?.status === "PLAYER_TURN";
  const won = resolved && (state?.multiplier ?? 0) > 0;
  const push = resolved && state?.multiplier === 1;
  const busy = startMut.isPending || actMut.isPending;

  const outcomeLabel = () => {
    if (!resolved || !state) return "";
    if (state.pBJ) return "Blackjack ! ×2.5";
    if (state.pBust) return "Perdu — dépassé 21";
    if (state.dBust) return "Gagné — croupier bust !";
    if (push) return "Égalité — mise remboursée";
    if ((state.playerTotal ?? 0) > (state.dealerTotal ?? 0)) return "Gagné !";
    return "Perdu";
  };

  const playerCards = state?.playerCards ?? [];
  const dealerCards = state?.dealerCards ?? [];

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
          {state ? (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {dealerCards.map((c, i) => (
                <div
                  key={`${dealingKey}-d-${i}`}
                  style={{
                    animation: `yl-card-pop 0.42s var(--ease-out) ${i * 0.08}s both`,
                    willChange: "transform, opacity",
                  }}
                >
                  <CardFace card={c} faceDown={c === null} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <CardFace card={null} faceDown />
              <CardFace card={null} faceDown />
            </div>
          )}
          {state && resolved ? (
            <div
              className="yl-caps"
              style={{
                color: "rgba(212,162,76,0.55)",
                marginTop: 8,
                fontSize: 10,
              }}
            >
              {state.dBust ? "Bust" : state.dealerTotal}
            </div>
          ) : null}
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
          {state ? (
            <>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {playerCards.map((c, i) => (
                  <div
                    key={`${dealingKey}-p-${i}`}
                    style={{
                      animation: `yl-card-pop 0.42s var(--ease-out) ${0.12 + i * 0.08}s both`,
                      willChange: "transform, opacity",
                    }}
                  >
                    <CardFace card={c} />
                  </div>
                ))}
              </div>
              <div
                className="yl-mono"
                style={{
                  color: state.pBust
                    ? "#c8332c"
                    : state.pBJ
                      ? "#f0c674"
                      : "#f4ead3",
                  fontSize: 13,
                  fontWeight: 700,
                  marginTop: 8,
                }}
              >
                {state.pBust
                  ? "Bust !"
                  : state.pBJ
                    ? "Blackjack !"
                    : state.playerTotal}
              </div>
            </>
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <CardFace card={null} faceDown />
              <CardFace card={null} faceDown />
            </div>
          )}
        </div>
      </div>

      {/* Hit / Stand action bar */}
      {playerTurn && (
        <div
          style={{ display: "flex", gap: 8 }}
          role="group"
          aria-label="Actions blackjack"
        >
          <YLButton
            kind="gold"
            size="lg"
            type="button"
            disabled={busy}
            onClick={() => actMut.mutate("HIT")}
            style={{ flex: 1, justifyContent: "center" }}
          >
            Tirer · 要牌
          </YLButton>
          <YLButton
            kind="red"
            size="lg"
            type="button"
            disabled={busy}
            onClick={() => actMut.mutate("STAND")}
            style={{ flex: 1, justifyContent: "center" }}
          >
            Rester · 停牌
          </YLButton>
        </div>
      )}

      {/* Result banner */}
      {resolved && state && (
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
          {won && !push && state.dollarsWon != null && (
            <div
              className="yl-mono"
              style={{ color: "#6dbf9a", fontSize: 18, fontWeight: 700 }}
            >
              +${state.dollarsWon.toFixed(2)}
            </div>
          )}
          <div style={{ color: "#8a7953", fontSize: 11, marginTop: 4 }}>
            {state.chipsBalance} jetons · $
            {Number(state.dollarsBalance).toFixed(2)}
          </div>
        </div>
      )}

      {/* Bet selector (hidden while a hand is in progress) */}
      {!playerTurn && (
        <BetSelector
          value={betChips}
          onChange={setBetChips}
          pointsTotal={pointsTotal}
          minBet={5}
          disabled={busy}
        />
      )}

      {!playerTurn && (
        <YLButton
          kind="gold"
          size="lg"
          type="button"
          disabled={busy}
          onClick={() => {
            setState(null);
            startMut.mutate();
          }}
          style={{ justifyContent: "center" }}
        >
          {busy
            ? "Distribution…"
            : resolved
              ? "Nouvelle donne"
              : "Distribuer les cartes"}
        </YLButton>
      )}
    </div>
  );
}
