import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PronunciationButton } from "../components/PronunciationButton";
import {
  YLButton,
  YLProgress,
  YLTopbar,
  YLPinyin,
  YLTabs,
  inferToneFromPinyin,
  YlIcons,
  YLLoader,
} from "../components/ui";
import { api } from "../services/api";
import { useIsMobile } from "../hooks/useIsMobile";

type Category = { id: string; name: string };

type Word = {
  id: string;
  simplified: string;
  pinyinTone: string;
  meaning: string;
  timesSeen: number;
  timesCorrect: number;
  timesWrong: number;
  nextReviewAt: string;
  category?: Category;
};

const tabs = ["Tous", "Dus", "HSK"] as const;
type Tab = (typeof tabs)[number];

export function DictionaryPage() {
  const navigate = useNavigate();
  const isMobile = useIsMobile(768);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("Tous");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const wordsQ = useQuery({
    queryKey: ["vocabulary", submittedSearch],
    queryFn: async () =>
      (
        await api.get<Word[]>("/vocabulary", {
          params: { search: submittedSearch || undefined },
        })
      ).data,
  });

  const words = wordsQ.data ?? [];
  const now = Date.now();

  const filtered = useMemo(() => {
    let w = words;
    if (activeTab === "Dus") {
      w = w.filter((x) => new Date(x.nextReviewAt).getTime() <= now);
    }
    if (activeTab === "HSK") {
      w = w.filter((x) =>
        (x.category?.name ?? "").toLowerCase().includes("hsk"),
      );
    }
    return w;
  }, [words, activeTab, now]);

  const totalCount = words.length;

  return (
    <div
      className="yl-root yl-bg-velvet"
      style={{
        width: "100%",
        height: "100%",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <YLTopbar
        title="Dictionnaire"
        zh="词典"
        subtitle={`${totalCount} mots chargés`}
        right={
          <Link to="/words/new" style={{ textDecoration: "none" }}>
            <YLButton kind="gold" size="sm" icon={<YlIcons.Plus s={12} />}>
              Nouveau mot
            </YLButton>
          </Link>
        }
      />

      <div
        style={{
          padding: "18px clamp(12px, 4vw, 28px) 14px",
          display: "flex",
          gap: 10,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#8a7953",
            }}
          >
            <YlIcons.Search s={14} />
          </div>
          <input
            placeholder="Chercher 中文, pinyin ou français..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setSubmittedSearch(search.trim());
            }}
            style={{
              width: "100%",
              padding: "10px 14px 10px 38px",
              background: "rgba(11,7,6,0.8)",
              border: "1px solid rgba(212,162,76,0.25)",
              color: "#f4ead3",
              fontSize: 13,
              borderRadius: 2,
              fontFamily: "inherit",
              outline: "none",
            }}
          />
        </div>
        <YLButton
          kind="ghost"
          size="sm"
          onClick={() => setSubmittedSearch(search.trim())}
        >
          Chercher
        </YLButton>
        <YLTabs
          items={[...tabs]}
          active={activeTab}
          onChange={(t) => setActiveTab(t as Tab)}
        />
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 clamp(12px, 4vw, 28px) 28px", WebkitOverflowScrolling: "touch" }}>
        {!isMobile && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "90px 1fr 120px 80px 100px 52px",
              padding: "10px 16px",
              borderBottom: "1px solid rgba(212,162,76,0.2)",
              color: "#8a7953",
            }}
            className="yl-caps"
          >
            <span>Chinois</span>
            <span>Français · Pinyin</span>
            <span>Catégorie</span>
            <span>Vues</span>
            <span>Précision</span>
            <span />
          </div>
        )}
        {wordsQ.isLoading ? <YLLoader variant="inline" /> : null}
        {filtered.map((w) => {
          const acc =
            w.timesSeen > 0
              ? Math.round((w.timesCorrect / w.timesSeen) * 100)
              : 0;
          const cat = w.category?.name ?? "—";
          const casino = cat.toLowerCase().includes("casino");
          const tone = inferToneFromPinyin(w.pinyinTone);
          return (
            <div
              key={w.id}
              role="button"
              tabIndex={0}
              onClick={() => navigate(`/words/${w.id}/edit`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ")
                  navigate(`/words/${w.id}/edit`);
              }}
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "auto 1fr auto"
                  : "90px 1fr 120px 80px 100px 52px",
                columnGap: isMobile ? 12 : undefined,
                rowGap: isMobile ? 6 : undefined,
                padding: isMobile ? "12px 8px" : "14px 16px",
                borderBottom: "1px solid rgba(212,162,76,0.08)",
                alignItems: "center",
                cursor: "pointer",
                color: "inherit",
              }}
            >
              <div className="yl-zh" style={{ fontSize: 24, color: "#f0c674" }}>
                {w.simplified}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: "#f4ead3", fontSize: 14 }}>
                  {w.meaning}
                </div>
                <div style={{ fontSize: 11, marginTop: 2 }}>
                  <YLPinyin text={w.pinyinTone} tone={tone} />
                </div>
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: casino ? "#c8332c" : "#d4a24c",
                  border: `1px solid ${casino ? "rgba(200,51,44,0.3)" : "rgba(212,162,76,0.3)"}`,
                  padding: "3px 8px",
                  display: "inline-block",
                  width: "fit-content",
                  borderRadius: 2,
                  gridColumn: isMobile ? "1 / -1" : undefined,
                  justifySelf: isMobile ? "start" : undefined,
                }}
                className="yl-caps"
              >
                {cat}
              </div>
              <div
                className="yl-mono"
                style={{
                  color: "#bfae84",
                  fontSize: 12,
                  gridColumn: isMobile ? "1 / 2" : undefined,
                  textAlign: isMobile ? "center" : undefined,
                }}
              >
                {w.timesSeen}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  gridColumn: isMobile ? "2 / 3" : undefined,
                }}
              >
                <YLProgress value={acc / 100} />
                <span
                  className="yl-mono"
                  style={{ fontSize: 10, color: "#8a7953", minWidth: 26 }}
                >
                  {acc}%
                </span>
              </div>
              <div
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                style={{
                  color: "#5c4e33",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  justifyContent: "flex-end",
                  gridColumn: isMobile ? "3 / 4" : undefined,
                  gridRow: isMobile ? "1 / 2" : undefined,
                }}
              >
                <PronunciationButton text={w.simplified} />
                <YlIcons.Chevron s={12} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
