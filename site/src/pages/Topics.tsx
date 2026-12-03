import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { LEVEL_TEXT, type Problem } from "@/lib/data";
import { go } from "@/lib/router";
import { setTopicFilter, useLearned } from "@/lib/store";

export function Topics({ problems }: { problems: Problem[] }) {
  const { ids } = useLearned();
  const [q, setQ] = useState("");
  const topics = useMemo(() => {
    const map = new Map<string, Problem[]>();
    for (const p of problems) for (const t of p.topics) map.set(t, [...(map.get(t) ?? []), p]);
    return [...map].sort((a, b) => b[1].length - a[1].length);
  }, [problems]);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? topics.filter(([t]) => t.toLowerCase().includes(s)) : topics;
  }, [topics, q]);

  return (
    <div className="hero-backdrop flex-1">
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Học theo chủ đề</h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Chọn một kỹ thuật rồi luyện liền nhiều bài cùng dạng để nhận diện khuôn mẫu thuật toán nhanh hơn.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Lọc chủ đề…" className="bg-card pl-9" />
          </div>
        </div>

        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map(([topic, list]) => {
            const easy = list.filter((p) => p.level === "Easy").length;
            const med = list.filter((p) => p.level === "Medium").length;
            const hard = list.filter((p) => p.level === "Hard").length;
            const learned = list.filter((p) => ids.includes(p.id)).length;
            const pct = Math.round((learned / list.length) * 100);
            return (
              <button
                key={topic}
                onClick={() => { setTopicFilter(topic); go("/"); }}
                className="group flex flex-col justify-between rounded-2xl border bg-card/95 p-4 text-left shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[var(--brand)]/50 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="truncate text-[15px] font-semibold transition-colors group-hover:text-[var(--brand)]">{topic}</span>
                    <span className="flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-medium text-muted-foreground">
                      {list.length}
                      <ArrowUpRight className="size-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                  <div className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-muted">
                    <span className="bg-[var(--level-easy)]" style={{ width: `${(easy / list.length) * 100}%` }} />
                    <span className="bg-[var(--level-medium)]" style={{ width: `${(med / list.length) * 100}%` }} />
                    <span className="bg-[var(--level-hard)]" style={{ width: `${(hard / list.length) * 100}%` }} />
                  </div>
                  <div className="mt-2.5 flex items-center gap-3 font-mono text-[11px] tabular-nums">
                    <span className={LEVEL_TEXT.Easy}>{easy} E</span>
                    <span className={LEVEL_TEXT.Medium}>{med} M</span>
                    <span className={LEVEL_TEXT.Hard}>{hard} H</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t pt-2.5 text-xs text-muted-foreground">
                  <span>Đã học {learned}/{list.length}</span>
                  <span className="font-mono tabular-nums">{pct}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
