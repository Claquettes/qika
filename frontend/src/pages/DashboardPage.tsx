import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import {
  YLButton,
  YLDragon,
  YLFrame,
  YLProgress,
  YLStat,
  YLTopbar,
  YLPinyin,
  inferToneFromPinyin,
  YlIcons,
  YLLoader,
} from "../components/ui";
import { api } from "../services/api";

type Word = {
  id: string;
  simplified: string;
  pinyinTone: string;
  meaning: string;
};

type ReviewActivity = {
  id: string;
  rating: string;
  reviewedAt: string;
  word: Word;
};

type Dashboard = {
  totalWordsUnlocked: number;
  wordsDueToday: number;
  totalPoints: number;
  chipsBalance: number;
  dollarsBalance: number;
  currentStreak: number;
  bestStreak: number;
  hardestWords: Word[];
  recentReviewActivity: ReviewActivity[];
  accuracyByMode: {
    mode: string;
    total: number;
    correct: number;
    accuracy: number;
  }[];
};

const ratingFr: Record<string, string> = {
  GOOD: "Bien",
  EASY: "Facile",
  HARD: "Difficile",
  AGAIN: "Encore",
};

const ratingColor: Record<string, string> = {
  GOOD: "#6dbf9a",
  EASY: "#4a8db8",
  HARD: "#d97a2a",
  AGAIN: "#c8332c",
};

type Overview = {
  reviewedCardsToday: number;
  dailyTimeline: Array<{
    date: string;
    reviewedCount: number;
    correctCount: number;
    points: number;
  }>;
};

const WEEKDAY_LETTERS = ["D", "L", "M", "M", "J", "V", "S"];

export function DashboardPage() {
  const dashboardQ = useQuery({
    queryKey: ["stats-dashboard"],
    queryFn: async () => (await api.get<Dashboard>("/stats/dashboard")).data,
  });

  const overviewQ = useQuery({
    queryKey: ["stats-overview"],
    queryFn: async () => (await api.get<Overview>("/stats/overview")).data,
  });

  const data = dashboardQ.data;
  if (dashboardQ.isLoading || !data) {
    return <YLLoader label="Tableau de bord" />;
  }

  const due = data.wordsDueToday;
  const todayReviews = overviewQ.data?.reviewedCardsToday ?? 0;
  const denom = Math.max(1, todayReviews + due);
  const sessionProgress = todayReviews / denom;
  const avgAcc =
    data.accuracyByMode?.length > 0
      ? Math.round(
          data.accuracyByMode.reduce((s, m) => s + m.accuracy, 0) /
            data.accuracyByMode.length,
        )
      : 0;

  const weekday = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });

  const timeline = overviewQ.data?.dailyTimeline ?? [];
  const maxReviewed = timeline.reduce(
    (max, day) => Math.max(max, day.reviewedCount),
    0,
  );
  const weekBars = timeline.map((day) => {
    const parsed = new Date(`${day.date}T00:00:00`);
    return {
      d: WEEKDAY_LETTERS[parsed.getDay()] ?? "?",
      v: maxReviewed > 0 ? day.reviewedCount / maxReviewed : 0,
      count: day.reviewedCount,
    };
  });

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
        title="Tableau de bord"
        zh="仪表板"
        subtitle={`Bienvenue · ${weekday}`}
        right={
          <Link to="/review" style={{ textDecoration: "none" }}>
            <YLButton kind="gold" size="sm" icon={<YlIcons.Book s={12} />}>
              Réviser · {due}
            </YLButton>
          </Link>
        }
      />

      <div
        style={{
          padding: "clamp(12px, 4vw, 28px)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          overflowY: "auto",
          flex: 1,
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))",
            gap: 14,
          }}
        >
          <YLStat
            label="À réviser"
            value={due}
            suffix="cartes"
            accent="gold"
            icon={<YlIcons.Book s={11} />}
          />
          <YLStat
            label="Série"
            value={data.currentStreak}
            suffix="j"
            accent="red"
            icon={<YlIcons.Flame s={11} />}
          />
          <YLStat
            label="Précision ∅"
            value={avgAcc}
            suffix="%"
            accent="jade"
            icon={<YlIcons.Check s={11} />}
          />
          <YLStat
            label="Mots"
            value={data.totalWordsUnlocked}
            accent="gold"
            icon={<YlIcons.Sparkle s={11} />}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: 16,
          }}
        >
          <YLFrame
            pad={20}
            style={{ position: "relative", overflow: "hidden" }}
          >
            <div
              style={{
                position: "absolute",
                right: -20,
                top: -10,
                pointerEvents: "none",
              }}
            >
              <YLDragon width={260} opacity={0.06} />
            </div>
            <div className="yl-caps" style={{ color: "#8a7953" }}>
              Aujourd&apos;hui
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 12,
                marginTop: 4,
              }}
            >
              <h3
                className="yl-display"
                style={{
                  fontSize: 28,
                  color: "#f4ead3",
                  fontWeight: 500,
                  margin: 0,
                }}
              >
                Session
              </h3>
              <span className="yl-zh" style={{ color: "#8a7953" }}>
                今日
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginTop: 18,
              }}
            >
              <div
                className="yl-display yl-mono"
                style={{
                  fontSize: "clamp(40px, 9vw, 56px)",
                  color: "#f0c674",
                  lineHeight: 1,
                  fontWeight: 500,
                }}
              >
                {todayReviews}
                <span style={{ color: "#5c4e33" }}>/{denom}</span>
              </div>
              <div style={{ flex: 1 }}>
                <YLProgress value={sessionProgress || 0.1} showGlow />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: 8,
                    color: "#8a7953",
                    fontSize: 11,
                  }}
                >
                  <span>{data.wordsDueToday} cartes dues</span>
                  <span>Chips {data.chipsBalance.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
              <Link to="/review" style={{ textDecoration: "none" }}>
                <YLButton kind="gold" size="md" icon={<YlIcons.Arrow s={13} />}>
                  Réviser
                </YLButton>
              </Link>
              <Link to="/dictionary" style={{ textDecoration: "none" }}>
                <YLButton kind="ghost" size="md">
                  Dictionnaire
                </YLButton>
              </Link>
            </div>
          </YLFrame>

          <div
            style={{
              padding: 20,
              background:
                "linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))",
              border: "1px solid rgba(212,162,76,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <div>
                <div className="yl-caps" style={{ color: "#8a7953" }}>
                  Cette semaine
                </div>
                <h3
                  className="yl-display"
                  style={{
                    fontSize: 20,
                    color: "#f4ead3",
                    fontWeight: 500,
                    margin: "4px 0 0",
                  }}
                >
                  Activité
                </h3>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 10,
                height: 120,
                marginTop: 18,
              }}
            >
              {weekBars.map((s, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: `${s.v * 100}%`,
                      background:
                        s.v >= 0.85
                          ? "linear-gradient(180deg, #f0c674, #a87b2d)"
                          : "linear-gradient(180deg, rgba(212,162,76,0.5), rgba(212,162,76,0.2))",
                      borderRadius: "2px 2px 0 0",
                      minHeight: 4,
                    }}
                  />
                  <div
                    className="yl-caps"
                    style={{
                      color: s.v >= 0.85 ? "#f0c674" : "#5c4e33",
                      fontSize: 9,
                    }}
                  >
                    {s.d}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: "1px solid rgba(212,162,76,0.15)",
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11,
                color: "#8a7953",
              }}
            >
              <span>{data.totalWordsUnlocked} mots</span>
              <span className="yl-mono" style={{ color: "#bfae84" }}>
                ${Number(data.dollarsBalance).toFixed(0)}
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: 16,
          }}
        >
          <div
            style={{
              padding: 20,
              background:
                "linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))",
              border: "1px solid rgba(212,162,76,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 14,
              }}
            >
              <div>
                <div className="yl-caps" style={{ color: "#8a7953" }}>
                  Récemment vues
                </div>
                <h3
                  className="yl-display"
                  style={{
                    fontSize: 20,
                    color: "#f4ead3",
                    fontWeight: 500,
                    margin: "4px 0 0",
                  }}
                >
                  Derniers mots
                </h3>
              </div>
              <Link
                to="/dictionary"
                className="yl-caps"
                style={{
                  background: "none",
                  border: "none",
                  color: "#d4a24c",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textDecoration: "none",
                }}
              >
                Voir tout →
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {(data.recentReviewActivity ?? []).slice(0, 6).map((ev, i) => {
                const w = ev.word;
                const tone = inferToneFromPinyin(w.pinyinTone);
                return (
                  <div
                    key={ev.id}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "70px 1fr auto",
                      gap: 14,
                      padding: "11px 0",
                      borderBottom:
                        i < 5 ? "1px solid rgba(212,162,76,0.1)" : "none",
                      alignItems: "center",
                    }}
                  >
                    <div
                      className="yl-zh"
                      style={{ fontSize: 22, color: "#f0c674" }}
                    >
                      {w.simplified}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, color: "#f4ead3" }}>
                        {w.meaning}
                      </div>
                      <div style={{ fontSize: 11, color: "#8a7953" }}>
                        <YLPinyin text={w.pinyinTone} tone={tone} />
                      </div>
                    </div>
                    <div
                      className="yl-caps"
                      style={{
                        color: ratingColor[ev.rating] ?? "#8a7953",
                        fontSize: 9,
                      }}
                    >
                      {ratingFr[ev.rating] ?? ev.rating}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              padding: 20,
              background:
                "linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))",
              border: "1px solid rgba(212,162,76,0.18)",
            }}
          >
            <div className="yl-caps" style={{ color: "#8a7953" }}>
              Mots difficiles
            </div>
            <h3
              className="yl-display"
              style={{
                fontSize: 20,
                color: "#f4ead3",
                fontWeight: 500,
                margin: "4px 0 14px",
              }}
            >
              À renforcer
            </h3>
            {(data.hardestWords ?? []).map((w, i) => (
              <div
                key={w.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "11px 0",
                  borderBottom:
                    i < (data.hardestWords?.length ?? 0) - 1
                      ? "1px solid rgba(212,162,76,0.1)"
                      : "none",
                }}
              >
                <div
                  style={{
                    width: 3,
                    height: 28,
                    background: "#c8332c",
                    borderRadius: 1,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{ display: "flex", gap: 8, alignItems: "baseline" }}
                  >
                    <span
                      className="yl-zh"
                      style={{ color: "#f0c674", fontSize: 18 }}
                    >
                      {w.simplified}
                    </span>
                    <span style={{ color: "#bfae84", fontSize: 12 }}>
                      {w.meaning}
                    </span>
                  </div>
                </div>
                <Link
                  to={`/words/${w.id}/edit`}
                  style={{
                    color: "#d4a24c",
                    fontSize: 11,
                    textDecoration: "none",
                  }}
                >
                  Éditer
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
