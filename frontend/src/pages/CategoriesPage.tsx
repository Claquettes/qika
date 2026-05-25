import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import {
  YLButton,
  YLProgress,
  YLTopbar,
  YlIcons,
  YLLoader,
} from "../components/ui";
import { api } from "../services/api";

type Category = { id: string; name: string };

type Word = { id: string; categoryId: string; nextReviewAt: string };

const COLORS = [
  "#c8332c",
  "#d97a2a",
  "#d4a24c",
  "#4a8db8",
  "#4a9d7c",
  "#6dbf9a",
  "#8a7953",
  "#a82a26",
];

export function CategoriesPage() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");

  const categoriesQ = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await api.get<Category[]>("/categories")).data,
  });

  const wordsQ = useQuery({
    queryKey: ["vocabulary", "all-for-categories"],
    queryFn: async () =>
      (await api.get<Word[]>("/vocabulary", { params: { limit: 500 } })).data,
  });

  const counts = useMemo(() => {
    const m = new Map<string, { total: number; due: number }>();
    for (const w of wordsQ.data ?? []) {
      const cur = m.get(w.categoryId) ?? { total: 0, due: 0 };
      cur.total += 1;
      if (new Date(w.nextReviewAt).getTime() <= Date.now()) cur.due += 1;
      m.set(w.categoryId, cur);
    }
    return m;
  }, [wordsQ.data]);

  const createMut = useMutation({
    mutationFn: async (n: string) => {
      await api.post("/categories", { name: n });
    },
    onSuccess: () => {
      setName("");
      void queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  const removeMut = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/categories/${id}`);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["categories"] });
      void queryClient.invalidateQueries({ queryKey: ["vocabulary"] });
    },
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createMut.mutate(name.trim());
  };

  const cats = categoriesQ.data ?? [];
  const totalWords = wordsQ.data?.length ?? 0;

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
        title="Catégories"
        zh="分类"
        subtitle={`${cats.length} catégories · ${totalWords} mots`}
      />

      <form
        onSubmit={submit}
        style={{
          padding: "12px clamp(12px, 4vw, 28px)",
          display: "flex",
          gap: 10,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom de la catégorie"
          style={{
            flex: 1,
            maxWidth: 360,
            padding: "10px 12px",
            background: "rgba(11,7,6,0.8)",
            border: "1px solid rgba(212,162,76,0.3)",
            color: "#f4ead3",
            borderRadius: 2,
            outline: "none",
          }}
        />
        <YLButton
          kind="gold"
          size="sm"
          icon={<YlIcons.Plus s={12} />}
          type="submit"
        >
          Ajouter
        </YLButton>
      </form>

      <div
        style={{
          padding: "clamp(12px, 4vw, 28px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 14,
          flex: 1,
          overflow: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {categoriesQ.isLoading ? <YLLoader variant="inline" /> : null}
        {cats.map((c, i) => {
          const { total, due } = counts.get(c.id) ?? { total: 0, due: 0 };
          const col = COLORS[i % COLORS.length];
          const ch = c.name.slice(0, 1);
          return (
            <div
              key={c.id}
              style={{
                padding: 18,
                background:
                  "linear-gradient(180deg, rgba(43,18,20,0.7), rgba(26,10,11,0.9))",
                border: "1px solid rgba(212,162,76,0.2)",
                borderLeft: `3px solid ${col}`,
                position: "relative",
                borderRadius: 2,
              }}
            >
              <div
                className="yl-zh"
                style={{
                  position: "absolute",
                  top: 8,
                  right: 12,
                  fontSize: 40,
                  color: `${col}22`,
                  lineHeight: 1,
                }}
              >
                {ch}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  justifyContent: "space-between",
                }}
              >
                <h3
                  className="yl-display"
                  style={{
                    fontSize: 20,
                    color: "#f4ead3",
                    margin: 0,
                    fontWeight: 500,
                  }}
                >
                  {c.name}
                </h3>
                <button
                  type="button"
                  className="yl-caps"
                  onClick={() => removeMut.mutate(c.id)}
                  style={{
                    background: "rgba(200,51,44,0.15)",
                    border: "1px solid rgba(200,51,44,0.35)",
                    color: "#c8332c",
                    fontSize: 9,
                    cursor: "pointer",
                    borderRadius: 2,
                  }}
                >
                  Suppr.
                </button>
              </div>
              <div style={{ display: "flex", gap: 18, marginTop: 14 }}>
                <div>
                  <div
                    className="yl-display yl-mono"
                    style={{
                      fontSize: 22,
                      color: col,
                      fontWeight: 500,
                      lineHeight: 1,
                    }}
                  >
                    {total}
                  </div>
                  <div
                    className="yl-caps"
                    style={{ color: "#8a7953", marginTop: 4 }}
                  >
                    Mots
                  </div>
                </div>
                {due > 0 ? (
                  <div>
                    <div
                      className="yl-display yl-mono"
                      style={{
                        fontSize: 22,
                        color: "#c8332c",
                        fontWeight: 500,
                        lineHeight: 1,
                      }}
                    >
                      {due}
                    </div>
                    <div
                      className="yl-caps"
                      style={{ color: "#8a7953", marginTop: 4 }}
                    >
                      Dus
                    </div>
                  </div>
                ) : null}
              </div>
              <div style={{ marginTop: 14 }}>
                <YLProgress
                  value={total ? Math.min(1, due / Math.max(1, total)) : 0.1}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
