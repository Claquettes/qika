import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { ReviewMode, ReviewRating } from "../types/review";
import {
  YLBalance,
  YLButton,
  YLProgress,
  YLSeal,
  YLTopbar,
  YLKoi,
  YlIcons,
  YLLoader,
} from "../components/ui";
import { api } from "../services/api";
import { useMobileNav } from "../contexts/MobileNavContext";

type Card = {
  id: string;
  simplified: string;
  pinyinTone: string;
  meaning: string;
  category?: { id: string; name: string };
  hskLevel?: 1 | 2 | 3 | null;
};
type Category = { id: string; name: string };
type HskFilter = 1 | 2 | 3 | null;

function speakChinese(text: string) {
  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    window.speechSynthesis.speak(utterance);
  } catch {
    // ignore unsupported environments
  }
}

const modeLabel: Record<ReviewMode, string> = {
  FRENCH_TO_CHINESE: "FR → 中",
  CHINESE_TO_FRENCH: "中 → FR",
  PINYIN_TO_CHINESE: "Pinyin → 中",
  CHINESE_TO_ENGLISH: "中 → EN",
  AUDIO_TO_MEANING: "Audio → sens",
};

const ratings: {
  rating: ReviewRating;
  label: string;
  zh: string;
  c: string;
  next: string;
}[] = [
  { rating: "AGAIN", label: "Encore", zh: "红", c: "#c8332c", next: "< 1m" },
  { rating: "HARD", label: "Difficile", zh: "橙", c: "#d97a2a", next: "6m" },
  { rating: "GOOD", label: "Bien", zh: "绿", c: "#4a9d7c", next: "10m" },
  { rating: "EASY", label: "Facile", zh: "青", c: "#4a8db8", next: "3j" },
];

export function ReviewPage() {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<ReviewMode>("FRENCH_TO_CHINESE");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [hskLevel, setHskLevel] = useState<HskFilter>(null);
  const [training, setTraining] = useState(false);
  const [index, setIndex] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [sessionStats, setSessionStats] = useState({ correct: 0, wrong: 0 });

  const walletQ = useQuery({
    queryKey: ["casino-wallet"],
    queryFn: async () =>
      (
        await api.get<{ chipsBalance: number; dollarsBalance: number }>(
          "/casino/wallet",
        )
      ).data,
  });

  const categoriesQ = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await api.get<Category[]>("/categories")).data,
  });

  const sessionQ = useQuery({
    queryKey: ["review-session", mode, categoryId, training, hskLevel],
    queryFn: async () =>
      (
        await api.get<Card[]>("/review/session", {
          params: {
            mode,
            categoryId: categoryId ?? undefined,
            training,
            hskLevel: hskLevel ?? undefined,
          },
        })
      ).data,
  });

  const cards = sessionQ.data ?? [];
  const current = cards[index];

  // Reset index/reveal/stats when filters change
  useEffect(() => {
    setIndex(0);
    setReveal(false);
    setSessionStats({ correct: 0, wrong: 0 });
  }, [mode, categoryId, training, hskLevel]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.code === "Space" && !reveal && current) {
        e.preventDefault();
        setReveal(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reveal, current]);

  // Auto-play Chinese pronunciation when the card appears, except when the
  // mode requires the user to produce the Chinese (FR/EN → 中).
  const hidesChineseOnFront =
    mode === "FRENCH_TO_CHINESE" ||
    mode === "PINYIN_TO_CHINESE" ||
    mode === "AUDIO_TO_MEANING";
  useEffect(() => {
    if (!current) return;
    // Always play the audio when the front of the card appears, unless the
    // user has to produce the Chinese themselves (FR → 中, Pinyin → 中).
    const shouldAutoplay =
      mode === "CHINESE_TO_FRENCH" ||
      mode === "CHINESE_TO_ENGLISH" ||
      mode === "AUDIO_TO_MEANING";
    if (!shouldAutoplay) return;
    speakChinese(current.simplified);
  }, [current?.id, mode]);

  // Re-read the Chinese word when the answer is revealed.
  useEffect(() => {
    if (!reveal || !current) return;
    speakChinese(current.simplified);
  }, [reveal, current?.id]);

  const chips = walletQ.data?.chipsBalance ?? 0;
  const dollars = walletQ.data?.dollarsBalance ?? 0;

  const front =
    mode === "FRENCH_TO_CHINESE"
      ? current?.meaning
      : mode === "PINYIN_TO_CHINESE"
        ? current?.pinyinTone
        : mode === "AUDIO_TO_MEANING"
          ? null
          : current?.simplified;

  const submit = async (rating: ReviewRating) => {
    if (!current) return;
    await api.post("/review/submit", { wordId: current.id, mode, rating });
    setReveal(false);
    setSessionStats((s) => ({
      correct: s.correct + (rating !== "AGAIN" ? 1 : 0),
      wrong: s.wrong + (rating === "AGAIN" ? 1 : 0),
    }));
    queryClient.invalidateQueries({ queryKey: ["casino-wallet"] });
    queryClient.invalidateQueries({ queryKey: ["stats-dashboard"] });
    if (index + 1 < cards.length) {
      setIndex((i) => i + 1);
    } else {
      await sessionQ.refetch();
      setIndex(0);
    }
  };

  if (sessionQ.isLoading) return <YLLoader label="Session de révision" />;

  const categories = categoriesQ.data ?? [];
  const totalDone = sessionStats.correct + sessionStats.wrong;
  const accuracy =
    totalDone > 0 ? Math.round((sessionStats.correct / totalDone) * 100) : null;

  if (!current) {
    return (
      <div
        className="yl-root yl-bg-velvet"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
        }}
      >
        <YLTopbar
          title="Révision"
          zh="复习"
          subtitle={training ? "Mode entraînement libre" : "Aucune carte due"}
        />
        <FilterBar
          mode={mode}
          setMode={setMode}
          categories={categories}
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          hskLevel={hskLevel}
          setHskLevel={setHskLevel}
          training={training}
          setTraining={setTraining}
        />
        <div style={{ padding: "32px 28px", color: "#bfae84" }}>
          <p style={{ margin: "0 0 16px" }}>
            {training
              ? "Aucun mot dans cette catégorie."
              : "Aucune carte due pour ce mode. Active le mode entraînement ou reviens plus tard."}
          </p>
          <YLButton kind="gold" size="sm" onClick={() => setTraining(true)}>
            <YlIcons.Book s={12} /> Mode entraînement libre
          </YLButton>
        </div>
      </div>
    );
  }

  const progress = cards.length
    ? (index + (reveal ? 0.5 : 0)) / cards.length
    : 0;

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
        title="Révision"
        zh="复习"
        subtitle={`${training ? "⚡ Libre" : "SRS"} · ${index + 1} / ${cards.length}`}
        right={
          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <YLBalance chips={chips} dollars={dollars} size="sm" />
            <div
              style={{
                width: 1,
                height: 16,
                background: "rgba(212,162,76,0.2)",
              }}
            />
            <div className="yl-caps" style={{ color: "#8a7953" }}>
              {modeLabel[mode]}
            </div>
          </div>
        }
      />

      {/* Progress + filter bar */}
      <div
        style={{
          padding: "10px 28px 0",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div style={{ flex: 1 }}>
          <YLProgress value={progress} />
        </div>
        <div className="yl-mono" style={{ color: "#8a7953", fontSize: 11 }}>
          {index + 1}/{cards.length}
        </div>
      </div>

      <FilterBar
        mode={mode}
        setMode={setMode}
        categories={categories}
        categoryId={categoryId}
        setCategoryId={setCategoryId}
        hskLevel={hskLevel}
        setHskLevel={setHskLevel}
        training={training}
        setTraining={setTraining}
      />

      {/* Session stats bar */}
      {totalDone > 0 && (
        <div
          style={{
            padding: "4px 28px",
            display: "flex",
            gap: 16,
            alignItems: "center",
            borderBottom: "1px solid rgba(212,162,76,0.1)",
          }}
        >
          <div className="yl-caps" style={{ color: "#6dbf9a", fontSize: 10 }}>
            ✓ {sessionStats.correct}
          </div>
          <div className="yl-caps" style={{ color: "#c8332c", fontSize: 10 }}>
            ✗ {sessionStats.wrong}
          </div>
          {accuracy !== null && (
            <div className="yl-caps" style={{ color: "#8a7953", fontSize: 10 }}>
              Précision {accuracy}%
            </div>
          )}
          <div
            style={{
              flex: 1,
              height: 3,
              background: "rgba(11,7,6,0.5)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 2,
                background: "linear-gradient(90deg, #6dbf9a, #4a9d7c)",
                width: `${accuracy ?? 0}%`,
                transition: "width 400ms var(--ease-out)",
              }}
            />
          </div>
        </div>
      )}

      {/* Card area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "clamp(12px, 4vw, 28px)",
          position: "relative",
          minHeight: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 40,
            right: 60,
            pointerEvents: "none",
          }}
        >
          <YLKoi width={100} opacity={0.1} />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 60,
            pointerEvents: "none",
            transform: "scaleX(-1)",
          }}
        >
          <YLKoi width={80} opacity={0.08} />
        </div>

        <div className="yl-caps" style={{ color: "#8a7953", marginBottom: 18 }}>
          {mode === "FRENCH_TO_CHINESE"
            ? "Traduis en chinois"
            : mode === "PINYIN_TO_CHINESE"
              ? "Écris le caractère chinois"
              : mode === "AUDIO_TO_MEANING"
                ? "Écoute puis devine le sens"
                : "Traduis en français"}
          {current.category && (
            <span
              style={{
                marginLeft: 12,
                padding: "2px 6px",
                background: "rgba(212,162,76,0.1)",
                border: "1px solid rgba(212,162,76,0.2)",
                borderRadius: 2,
              }}
            >
              {current.category.name}
            </span>
          )}
        </div>

        <div
          style={{
            width: "min(460px, 92vw)",
            minHeight: 260,
            background: "linear-gradient(180deg, #efe6d2 0%, #d4c396 100%)",
            borderRadius: 4,
            position: "relative",
            boxShadow:
              "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px #8a6a33, 0 0 0 6px #1a0a0b, 0 0 0 7px #d4a24c",
            padding: "40px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            className="yl-corner tl"
            style={{ borderColor: "#5a4420", opacity: 0.8 }}
          />
          <div
            className="yl-corner tr"
            style={{ borderColor: "#5a4420", opacity: 0.8 }}
          />
          <div
            className="yl-corner bl"
            style={{ borderColor: "#5a4420", opacity: 0.8 }}
          />
          <div
            className="yl-corner br"
            style={{ borderColor: "#5a4420", opacity: 0.8 }}
          />

          <div
            className="yl-caps"
            style={{ color: "#8a6a33", marginBottom: 14 }}
          >
            {mode === "CHINESE_TO_FRENCH" ||
            mode === "CHINESE_TO_ENGLISH" ||
            mode === "AUDIO_TO_MEANING"
              ? "Question"
              : "À traduire"}
          </div>
          {front ? (
            <div
              className="yl-display"
              style={{
                fontSize: "clamp(28px, 6vw, 48px)",
                color: "#1a0f0a",
                fontWeight: 500,
                lineHeight: 1.1,
                textAlign: "center",
              }}
            >
              {front}
            </div>
          ) : null}
          {(!hidesChineseOnFront || mode === "AUDIO_TO_MEANING" || reveal) &&
          current ? (
            <button
              type="button"
              onClick={() => speakChinese(current.simplified)}
              aria-label="Réécouter le mot en chinois"
              className="yl-caps"
              style={{
                marginTop: 14,
                padding: "6px 14px",
                background: "transparent",
                border: "1px solid rgba(90,68,32,0.45)",
                color: "#5a4420",
                borderRadius: 999,
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 10,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              🔊 Réécouter
            </button>
          ) : null}

          {reveal ? (
            <div
              style={{ marginTop: 18, textAlign: "center", color: "#1a0f0a" }}
            >
              <div className="yl-zh" style={{ fontSize: 36, color: "#4a1417" }}>
                {current.simplified}
              </div>
              <div style={{ fontSize: 13, color: "#5a4420", marginTop: 4 }}>
                {current.pinyinTone}
              </div>
              <div style={{ fontSize: 15, marginTop: 8 }}>
                {current.meaning}
              </div>
            </div>
          ) : null}

          <div style={{ position: "absolute", bottom: -18, right: -18 }}>
            <YLSeal text="复" size={42} rotate={-8} />
          </div>
        </div>

        {!reveal ? (
          <button
            type="button"
            style={{
              marginTop: 22,
              background: "transparent",
              border: "1px solid rgba(212,162,76,0.35)",
              color: "#d4a24c",
              padding: "10px 22px",
              borderRadius: 999,
              cursor: "pointer",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
            className="yl-caps"
            onClick={() => setReveal(true)}
          >
            <YlIcons.Eye s={12} /> Révéler la réponse{" "}
            <span className="yl-mono" style={{ opacity: 0.6 }}>
              [Espace]
            </span>
          </button>
        ) : null}
      </div>

      {/* Rating buttons */}
      <div
        style={{
          padding: "16px clamp(12px, 4vw, 28px) 20px",
          borderTop: "1px solid rgba(212,162,76,0.18)",
          background: "rgba(11,7,6,0.5)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 90px), 1fr))",
            gap: 8,
          }}
        >
          {ratings.map((r) => (
            <button
              key={r.rating}
              type="button"
              aria-label={r.label}
              disabled={!reveal}
              onClick={() => submit(r.rating)}
              style={{
                padding: "10px clamp(8px, 2vw, 14px)",
                minWidth: 0,
                background: `linear-gradient(180deg, ${r.c}, ${r.c}cc)`,
                border: "1px solid rgba(0,0,0,0.3)",
                borderRadius: 2,
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 6px rgba(0,0,0,0.35)",
                color: "#fff",
                textAlign: "left",
                cursor: reveal ? "pointer" : "not-allowed",
                fontFamily: "inherit",
                opacity: reveal ? 1 : 0.45,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span className="yl-caps" style={{ fontSize: 10 }}>
                  {r.label}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  marginTop: 4,
                }}
              >
                <div className="yl-zh" style={{ fontSize: 22 }}>
                  {r.zh}
                </div>
                <div className="yl-mono" style={{ fontSize: 10, opacity: 0.8 }}>
                  {r.next}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Filter bar sub-component ──────────────────────────────────────────────────
function FilterBar({
  mode,
  setMode,
  categories,
  categoryId,
  setCategoryId,
  hskLevel,
  setHskLevel,
  training,
  setTraining,
}: {
  mode: ReviewMode;
  setMode: (m: ReviewMode) => void;
  categories: Category[];
  categoryId: string | null;
  setCategoryId: (id: string | null) => void;
  hskLevel: HskFilter;
  setHskLevel: (lvl: HskFilter) => void;
  training: boolean;
  setTraining: (v: boolean) => void;
}) {
  const nav = useMobileNav();
  const isMobile = nav?.isMobile ?? false;
  const [open, setOpen] = useState(false);

  const categoryName =
    categoryId === null
      ? "Tous"
      : (categories.find((c) => c.id === categoryId)?.name ?? "Tous");

  return (
    <>
      <div
        style={{
          padding: isMobile ? "8px 14px" : "8px 28px",
          borderBottom: "1px solid rgba(212,162,76,0.1)",
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
        }}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir les filtres"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 12px",
            borderRadius: 999,
            background: "rgba(212,162,76,0.12)",
            border: "1px solid rgba(212,162,76,0.35)",
            color: "#f0c674",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: 11,
          }}
          className="yl-caps"
        >
          <span aria-hidden style={{ fontSize: 12 }}>⚙</span> Filtres
        </button>
        <div
          style={{
            display: "flex",
            gap: 6,
            alignItems: "center",
            flexWrap: "wrap",
            color: "#8a7953",
            fontSize: 11,
          }}
        >
          <span
            style={{
              padding: "3px 8px",
              borderRadius: 999,
              border: "1px solid rgba(212,162,76,0.2)",
              color: "#bfae84",
            }}
          >
            {modeLabel[mode]}
          </span>
          <span
            style={{
              padding: "3px 8px",
              borderRadius: 999,
              border: "1px solid rgba(212,162,76,0.2)",
              color: "#bfae84",
              maxWidth: 160,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {categoryName}
          </span>
          <span
            style={{
              padding: "3px 8px",
              borderRadius: 999,
              border: "1px solid rgba(212,162,76,0.2)",
              color: "#bfae84",
            }}
          >
            {hskLevel === null ? "HSK · tous" : `HSK ${hskLevel}`}
          </span>
        </div>
        <div style={{ flex: 1 }} />
        <button
          type="button"
          onClick={() => setTraining(!training)}
          aria-pressed={training}
          aria-label="Basculer mode entraînement libre"
          style={{
            padding: "4px 10px",
            borderRadius: 999,
            fontSize: 11,
            cursor: "pointer",
            background: training ? "rgba(74,157,124,0.2)" : "transparent",
            border: training
              ? "1px solid rgba(74,157,124,0.5)"
              : "1px solid rgba(212,162,76,0.2)",
            color: training ? "#6dbf9a" : "#8a7953",
            fontFamily: "inherit",
          }}
        >
          ⚡ Libre
        </button>
      </div>

      {open ? (
        <FilterSheet
          isMobile={isMobile}
          onClose={() => setOpen(false)}
          mode={mode}
          setMode={setMode}
          categories={categories}
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          hskLevel={hskLevel}
          setHskLevel={setHskLevel}
          training={training}
          setTraining={setTraining}
        />
      ) : null}
    </>
  );
}

// ── Filter sheet / modal ─────────────────────────────────────────────────────
function FilterSheet({
  isMobile,
  onClose,
  mode,
  setMode,
  categories,
  categoryId,
  setCategoryId,
  hskLevel,
  setHskLevel,
  training,
  setTraining,
}: {
  isMobile: boolean;
  onClose: () => void;
  mode: ReviewMode;
  setMode: (m: ReviewMode) => void;
  categories: Category[];
  categoryId: string | null;
  setCategoryId: (id: string | null) => void;
  hskLevel: HskFilter;
  setHskLevel: (lvl: HskFilter) => void;
  training: boolean;
  setTraining: (v: boolean) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const pillStyle = (active: boolean, kind: "gold" | "jade" = "gold") => ({
    padding: "6px 12px",
    borderRadius: 999,
    fontSize: 12,
    cursor: "pointer",
    background: active
      ? kind === "jade"
        ? "rgba(74,157,124,0.2)"
        : "rgba(212,162,76,0.2)"
      : "transparent",
    border: active
      ? kind === "jade"
        ? "1px solid rgba(74,157,124,0.5)"
        : "1px solid rgba(212,162,76,0.5)"
      : "1px solid rgba(212,162,76,0.18)",
    color: active ? (kind === "jade" ? "#6dbf9a" : "#f0c674") : "#bfae84",
    fontFamily: "inherit" as const,
    transition: "all 150ms",
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Filtres de révision"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(11,7,6,0.7)",
        backdropFilter: "blur(4px)",
        zIndex: 100,
        display: "flex",
        alignItems: isMobile ? "flex-end" : "center",
        justifyContent: "center",
        padding: isMobile ? 0 : 24,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "linear-gradient(180deg, #1a0f0a 0%, #110907 100%)",
          border: "1px solid rgba(212,162,76,0.35)",
          borderRadius: isMobile ? "12px 12px 0 0" : 6,
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          width: isMobile ? "100%" : "min(520px, 92vw)",
          maxHeight: isMobile ? "85vh" : "85vh",
          overflowY: "auto",
          padding: "20px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div>
            <div
              className="yl-caps"
              style={{ color: "#8a7953", fontSize: 10 }}
            >
              复习 · Filtres
            </div>
            <div
              style={{
                color: "#f0c674",
                fontSize: 16,
                fontFamily: "inherit",
                marginTop: 2,
              }}
            >
              Configurer la session
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            style={{
              background: "transparent",
              border: "1px solid rgba(212,162,76,0.25)",
              color: "#bfae84",
              width: 32,
              height: 32,
              borderRadius: 999,
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 14,
            }}
          >
            ✕
          </button>
        </div>

        <section style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span
            className="yl-caps"
            style={{ color: "#8a7953", fontSize: 10 }}
          >
            Sens de traduction
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {(Object.keys(modeLabel) as ReviewMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                style={pillStyle(mode === m)}
              >
                {modeLabel[m]}
              </button>
            ))}
          </div>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span
            className="yl-caps"
            style={{ color: "#8a7953", fontSize: 10 }}
          >
            Niveau HSK
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {([null, 1, 2, 3] as HskFilter[]).map((lvl) => (
              <button
                key={String(lvl)}
                type="button"
                onClick={() => setHskLevel(lvl)}
                style={pillStyle(hskLevel === lvl)}
              >
                {lvl === null ? "Tous" : `HSK ${lvl}`}
              </button>
            ))}
          </div>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span
            className="yl-caps"
            style={{ color: "#8a7953", fontSize: 10 }}
          >
            Thème
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            <button
              type="button"
              onClick={() => setCategoryId(null)}
              style={pillStyle(categoryId === null)}
            >
              Tous
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategoryId(c.id)}
                style={pillStyle(categoryId === c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span
            className="yl-caps"
            style={{ color: "#8a7953", fontSize: 10 }}
          >
            Mode de session
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            <button
              type="button"
              onClick={() => setTraining(false)}
              style={pillStyle(!training)}
            >
              SRS (cartes dues)
            </button>
            <button
              type="button"
              onClick={() => setTraining(true)}
              style={pillStyle(training, "jade")}
            >
              ⚡ Entraînement libre
            </button>
          </div>
          <p
            style={{
              color: "#6d5f43",
              fontSize: 11,
              margin: 0,
              lineHeight: 1.4,
            }}
          >
            {training
              ? "Toutes les cartes du thème, sans planification SRS."
              : "Uniquement les cartes dues d'après la planification SRS."}
          </p>
        </section>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 8,
            paddingTop: 4,
          }}
        >
          <YLButton kind="gold" size="sm" onClick={onClose}>
            Appliquer
          </YLButton>
        </div>
      </div>
    </div>
  );
}
