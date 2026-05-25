import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { YLStat, YLTopbar, YLTabs, YlIcons, YLLoader } from "../components/ui";
import { api } from "../services/api";

type Overview = {
  dailyPoints: number;
  reviewedCardsToday: number;
  correctAnswersToday: number;
  weeklyReviewCount: number;
  weeklyAccuracy: number;
  chipsNet: number;
  dollarsNet: number;
};

export function StatsPage() {
  const [range, setRange] = useState("30j");

  const overviewQ = useQuery({
    queryKey: ["stats-overview"],
    queryFn: async () => (await api.get<Overview>("/stats/overview")).data,
  });

  const s = overviewQ.data;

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
        title="Statistiques"
        zh="统计"
        subtitle="Apprentissage & économie"
        right={
          <YLTabs
            items={["7j", "30j", "90j", "Tout"]}
            active={range}
            onChange={setRange}
          />
        }
      />

      <div
        style={{
          padding: "clamp(12px, 4vw, 28px)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          flex: 1,
          overflow: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {overviewQ.isLoading || !s ? <YLLoader variant="inline" /> : null}
        {s ? (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))",
                gap: 14,
              }}
            >
              <YLStat
                label="Révisions (7 j.)"
                value={s.weeklyReviewCount}
                accent="gold"
                icon={<YlIcons.Book s={11} />}
              />
              <YLStat
                label="Précision (7 j.)"
                value={s.weeklyAccuracy}
                suffix="%"
                accent="jade"
                icon={<YlIcons.Check s={11} />}
              />
              <YLStat
                label="Chips (cumul)"
                value={s.chipsNet >= 0 ? `+${s.chipsNet}` : `${s.chipsNet}`}
                accent="gold"
                icon={<YlIcons.Sparkle s={11} />}
              />
              <YLStat
                label="Dollars (cumul)"
                value={
                  s.dollarsNet >= 0
                    ? `+$${s.dollarsNet.toFixed(0)}`
                    : `-$${Math.abs(s.dollarsNet).toFixed(0)}`
                }
                accent="jade"
                icon={<YlIcons.Chart s={11} />}
              />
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
                Aujourd&apos;hui
              </div>
              <h3
                className="yl-display"
                style={{
                  fontSize: 20,
                  color: "#f4ead3",
                  margin: "8px 0 12px",
                  fontWeight: 500,
                }}
              >
                Points & cartes
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 110px), 1fr))",
                  gap: 16,
                  color: "#bfae84",
                  fontSize: 14,
                }}
              >
                <div>
                  <div className="yl-caps" style={{ color: "#5c4e33" }}>
                    Points
                  </div>
                  <div
                    className="yl-mono"
                    style={{ color: "#f0c674", fontSize: 22, marginTop: 4 }}
                  >
                    {s.dailyPoints}
                  </div>
                </div>
                <div>
                  <div className="yl-caps" style={{ color: "#5c4e33" }}>
                    Cartes
                  </div>
                  <div
                    className="yl-mono"
                    style={{ color: "#f0c674", fontSize: 22, marginTop: 4 }}
                  >
                    {s.reviewedCardsToday}
                  </div>
                </div>
                <div>
                  <div className="yl-caps" style={{ color: "#5c4e33" }}>
                    Bonnes rép.
                  </div>
                  <div
                    className="yl-mono"
                    style={{ color: "#6dbf9a", fontSize: 22, marginTop: 4 }}
                  >
                    {s.correctAnswersToday}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
