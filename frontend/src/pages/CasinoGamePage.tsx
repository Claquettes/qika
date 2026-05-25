import { useQuery } from "@tanstack/react-query";
import { YLBalance, YLTopbar } from "../components/ui";
import { RouletteGame } from "../components/casino/RouletteGame";
import { BlackjackGame } from "../components/casino/BlackjackGame";
import { PlinkoGame } from "../components/casino/PlinkoGame";
import { SlotsGame } from "../components/casino/SlotsGame";
import { api } from "../services/api";

type Game = "ROULETTE" | "BLACKJACK" | "PLINKO" | "SLOTS";

const META: Record<Game, { title: string; zh: string; subtitle: string }> = {
  ROULETTE: {
    title: "Roulette",
    zh: "轮盘",
    subtitle: "Rouge · Noir · Numéros",
  },
  BLACKJACK: {
    title: "Blackjack",
    zh: "廿一点",
    subtitle: "Bat le croupier à 21",
  },
  PLINKO: { title: "Plinko", zh: "弹珠", subtitle: "Laisse tomber la bille" },
  SLOTS: { title: "Machines à Sous", zh: "老虎机", subtitle: "龙 金 🏮 竹 鱼" },
};

export function CasinoGamePage({ game }: { game: Game }) {
  const walletQ = useQuery({
    queryKey: ["casino-wallet"],
    queryFn: async () =>
      (
        await api.get<{ chipsBalance: number; dollarsBalance: number }>(
          "/casino/wallet",
        )
      ).data,
  });

  const chips = walletQ.data?.chipsBalance ?? 0;
  const dollars = walletQ.data?.dollarsBalance ?? 0;
  const meta = META[game];

  return (
    <div
      className="yl-root yl-bg-velvet"
      style={{
        width: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <YLTopbar
        title={meta.title}
        zh={meta.zh}
        subtitle={meta.subtitle}
        right={<YLBalance chips={chips} dollars={dollars} size="sm" />}
      />

      <div
        style={{
          flex: 1,
          padding: "clamp(12px, 4vw, 24px)",
          overflow: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div
          style={{
            maxWidth: 560,
            margin: "0 auto",
            padding: "clamp(12px, 3.5vw, 24px)",
            background:
              "linear-gradient(180deg, rgba(43,18,20,0.85), rgba(26,10,11,0.95))",
            border: "1px solid rgba(212,162,76,0.25)",
            borderRadius: 2,
          }}
        >
          {game === "ROULETTE" && <RouletteGame />}
          {game === "BLACKJACK" && <BlackjackGame />}
          {game === "PLINKO" && <PlinkoGame />}
          {game === "SLOTS" && <SlotsGame />}
        </div>
      </div>
    </div>
  );
}
