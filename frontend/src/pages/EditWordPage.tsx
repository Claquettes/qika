import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { YLButton, YLFrame, YLTopbar, YLLoader } from "../components/ui";
import { api } from "../services/api";

type Category = { id: string; name: string };

type Word = {
  id: string;
  simplified: string;
  pinyinTone: string;
  pinyinPlain: string;
  meaning: string;
  notes: string | null;
  categoryId: string;
};

export function EditWordPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [form, setForm] = useState<Word | null>(null);

  const wordQ = useQuery({
    queryKey: ["vocabulary-word", id],
    queryFn: async () => (await api.get<Word>(`/vocabulary/${id}`)).data,
    enabled: Boolean(id),
  });

  const categoriesQ = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await api.get<Category[]>("/categories")).data,
  });

  useEffect(() => {
    if (wordQ.data) setForm(wordQ.data);
  }, [wordQ.data]);

  const saveMut = useMutation({
    mutationFn: async () => {
      if (!id || !form) return;
      await api.patch(`/vocabulary/${id}`, form);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["vocabulary"] });
      navigate("/dictionary");
    },
  });

  const deleteMut = useMutation({
    mutationFn: async () => {
      if (!id) return;
      await api.delete(`/vocabulary/${id}`);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["vocabulary"] });
      navigate("/dictionary");
    },
  });

  if (wordQ.isLoading || !form) {
    return <YLLoader />;
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    saveMut.mutate();
  };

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
      <YLTopbar title="Modifier le mot" zh="编辑" subtitle={form.simplified} />
      <div style={{ padding: "clamp(12px, 4vw, 28px)", flex: 1, overflow: "auto", WebkitOverflowScrolling: "touch" }}>
        <YLFrame pad={24} style={{ maxWidth: 520 }}>
          <form
            onSubmit={submit}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            {(
              ["simplified", "pinyinTone", "pinyinPlain", "meaning"] as const
            ).map((k) => (
              <div key={k}>
                <div
                  className="yl-caps"
                  style={{ color: "#8a7953", marginBottom: 4 }}
                >
                  {k}
                </div>
                <input
                  value={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "rgba(11,7,6,0.8)",
                    border: "1px solid rgba(212,162,76,0.3)",
                    color: "#f4ead3",
                    borderRadius: 2,
                    outline: "none",
                  }}
                />
              </div>
            ))}
            <div>
              <div
                className="yl-caps"
                style={{ color: "#8a7953", marginBottom: 4 }}
              >
                notes
              </div>
              <textarea
                value={form.notes ?? ""}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  background: "rgba(11,7,6,0.8)",
                  border: "1px solid rgba(212,162,76,0.3)",
                  color: "#f4ead3",
                  borderRadius: 2,
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
            </div>
            <div>
              <div
                className="yl-caps"
                style={{ color: "#8a7953", marginBottom: 4 }}
              >
                Catégorie
              </div>
              <select
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  background: "rgba(11,7,6,0.8)",
                  border: "1px solid rgba(212,162,76,0.3)",
                  color: "#f4ead3",
                  borderRadius: 2,
                }}
              >
                {(categoriesQ.data ?? []).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <YLButton kind="gold" type="submit" disabled={saveMut.isPending}>
                Enregistrer
              </YLButton>
              <YLButton type="button" kind="ghost" onClick={() => navigate(-1)}>
                Retour
              </YLButton>
              <YLButton
                type="button"
                kind="red"
                onClick={() => deleteMut.mutate()}
                disabled={deleteMut.isPending}
              >
                Supprimer
              </YLButton>
            </div>
          </form>
        </YLFrame>
      </div>
    </div>
  );
}
