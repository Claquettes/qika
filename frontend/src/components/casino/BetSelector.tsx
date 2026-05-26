import { useMemo } from "react";

export type BetTier = {
  amount: number;
  /** Minimum pointsTotal required to unlock this bet amount. */
  unlockPoints: number;
  label: string;
  zh: string;
};

/**
 * Bet tiers tied to vocabulary mastery (pointsTotal).
 * Lower amounts are always available; bigger bets unlock as the player learns more.
 */
export const BET_TIERS: BetTier[] = [
  { amount: 1, unlockPoints: 0, label: "Pièce", zh: "分" },
  { amount: 5, unlockPoints: 0, label: "Petite", zh: "小" },
  { amount: 10, unlockPoints: 0, label: "Mise", zh: "注" },
  { amount: 25, unlockPoints: 50, label: "Confiant", zh: "信" },
  { amount: 50, unlockPoints: 150, label: "Audacieux", zh: "勇" },
  { amount: 100, unlockPoints: 400, label: "Gros lot", zh: "百" },
  { amount: 250, unlockPoints: 1000, label: "Maître", zh: "师" },
  { amount: 500, unlockPoints: 2500, label: "Royal", zh: "王" },
  { amount: 1000, unlockPoints: 6000, label: "Impérial", zh: "皇" },
  { amount: 5000, unlockPoints: 15000, label: "Légende", zh: "神" },
];

export function maxUnlockedBet(pointsTotal: number): number {
  let max = BET_TIERS[0].amount;
  for (const t of BET_TIERS) {
    if (pointsTotal >= t.unlockPoints) max = t.amount;
  }
  return max;
}

export function nextLockedTier(pointsTotal: number): BetTier | null {
  return BET_TIERS.find((t) => t.unlockPoints > pointsTotal) ?? null;
}

export function BetSelector({
  value,
  onChange,
  pointsTotal,
  minBet = 1,
  disabled = false,
}: {
  value: number;
  onChange: (v: number) => void;
  pointsTotal: number;
  minBet?: number;
  disabled?: boolean;
}) {
  const maxUnlocked = useMemo(() => maxUnlockedBet(pointsTotal), [pointsTotal]);
  const nextTier = useMemo(() => nextLockedTier(pointsTotal), [pointsTotal]);

  const tiers = BET_TIERS.filter((t) => t.amount >= minBet);
  const progress = nextTier
    ? Math.min(1, pointsTotal / nextTier.unlockPoints)
    : 1;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <span
          className="yl-caps"
          style={{ color: "#8a7953", fontSize: 10 }}
        >
          Mise · Jetons
        </span>
        <span
          className="yl-caps"
          style={{ color: "#bfae84", fontSize: 9 }}
          title="Plafond débloqué selon tes points de vocabulaire"
        >
          Plafond {maxUnlocked.toLocaleString()}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(76px, 1fr))",
          gap: 6,
        }}
        role="radiogroup"
        aria-label="Choisir la mise"
      >
        {tiers.map((t) => {
          const unlocked = pointsTotal >= t.unlockPoints;
          const active = value === t.amount;
          return (
            <button
              key={t.amount}
              type="button"
              role="radio"
              aria-checked={active}
              aria-disabled={!unlocked || disabled}
              disabled={!unlocked || disabled}
              title={
                unlocked
                  ? `${t.label} · ${t.amount} jetons`
                  : `Verrouillé · débloqué à ${t.unlockPoints} points (tu as ${pointsTotal})`
              }
              onClick={() => unlocked && onChange(t.amount)}
              style={{
                position: "relative",
                padding: "8px 6px",
                borderRadius: 4,
                cursor: unlocked && !disabled ? "pointer" : "not-allowed",
                background: active
                  ? "linear-gradient(180deg, rgba(212,162,76,0.28), rgba(212,162,76,0.12))"
                  : unlocked
                    ? "rgba(11,7,6,0.6)"
                    : "rgba(11,7,6,0.85)",
                border: active
                  ? "1px solid rgba(240,198,116,0.7)"
                  : unlocked
                    ? "1px solid rgba(212,162,76,0.25)"
                    : "1px dashed rgba(212,162,76,0.15)",
                color: unlocked ? "#f0c674" : "#5c4e33",
                fontFamily: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
                transition:
                  "transform 120ms var(--ease-out), background 200ms, border-color 200ms",
                transform: active ? "translateY(-1px)" : "none",
                boxShadow: active
                  ? "0 4px 10px rgba(0,0,0,0.45), 0 0 0 1px rgba(240,198,116,0.25)"
                  : "none",
                opacity: unlocked ? 1 : 0.6,
              }}
            >
              <span
                className="yl-zh"
                style={{
                  fontSize: 14,
                  color: unlocked ? "#f0c674" : "#6d5f43",
                  lineHeight: 1,
                }}
                aria-hidden
              >
                {unlocked ? t.zh : "锁"}
              </span>
              <span
                className="yl-mono"
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: unlocked
                    ? active
                      ? "#fff8e0"
                      : "#f0c674"
                    : "#6d5f43",
                  lineHeight: 1,
                }}
              >
                {t.amount.toLocaleString()}
              </span>
              {!unlocked && (
                <span
                  className="yl-caps"
                  style={{ fontSize: 8, color: "#6d5f43" }}
                >
                  {t.unlockPoints}p
                </span>
              )}
            </button>
          );
        })}
      </div>

      {nextTier && (
        <div
          style={{ display: "flex", flexDirection: "column", gap: 4 }}
          aria-live="polite"
        >
          <div
            style={{
              height: 4,
              background: "rgba(11,7,6,0.6)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress * 100}%`,
                background:
                  "linear-gradient(90deg, rgba(212,162,76,0.4), #f0c674)",
                transition: "width 400ms var(--ease-out)",
              }}
            />
          </div>
          <span
            className="yl-caps"
            style={{ fontSize: 9, color: "#6d5f43" }}
          >
            Prochain palier — {nextTier.amount.toLocaleString()} jetons à{" "}
            {nextTier.unlockPoints} points ({pointsTotal}/{nextTier.unlockPoints}
            )
          </span>
        </div>
      )}
    </div>
  );
}
