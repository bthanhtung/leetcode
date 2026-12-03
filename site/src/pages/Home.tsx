import { ArrowRight, Check, Layers, Play, Search, Shuffle, Sparkles, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useViz } from "@/hooks/use-viz";
import { LEVEL_BADGE, LEVEL_TEXT, type Problem } from "@/lib/data";
import { go } from "@/lib/router";
import { useFilters, useLearned } from "@/lib/store";
import { cn } from "@/lib/utils";

const LEVEL_ORDER = { Easy: 0, Medium: 1, Hard: 2 };

const SHOWCASE: { slug: string; tag: string; desc: string }[] = [
  { slug: "trapping-rain-water", tag: "Two Pointers · Bars", desc: "Cột nước tích tụ hai đầu trực quan" },
  { slug: "n-queens", tag: "Backtracking · Grid", desc: "Thử sai & quay lui trên bàn cờ" },
  { slug: "word-ladder", tag: "Graph · BFS", desc: "Loang đồ thị tìm đường ngắn nhất" },
  { slug: "lru-cache", tag: "Design · Cache", desc: "Cập nhật thứ tự & đẩy phần tử cũ" },
  { slug: "merge-intervals", tag: "Intervals · Sort", desc: "Gộp đoạn giao nhau trên trục số" },
  { slug: "edit-distance", tag: "2D DP · Table", desc: "Điền bảng quy hoạch động từng ô" },
];

let listScroll = 0;

export function Home({ problems }: { problems: Problem[] }) {
  useLayoutEffect(() => {
    window.scrollTo(0, listScroll);
  }, []);
  useEffect(() => {
    const remember = () => { listScroll = window.scrollY; };
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, []);
  const { filters, setFilters } = useFilters();
  const { ids, isLearned, toggle } = useLearned();
  const viz = useViz();
  const vizCount = viz?.slugs().length;
  const topics = useMemo(() => [...new Set(problems.flatMap((p) => p.topics))].sort(), [problems]);
  const bySlug = useMemo(() => new Map(problems.map((p) => [p.slug, p])), [problems]);

  const shown = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const out = problems.filter((p) =>
      (filters.level === "all" || p.level === filters.level) &&
      (filters.topic === "all" || p.topics.includes(filters.topic)) &&
      (filters.status === "all" || ids.includes(p.id) === (filters.status === "learned")) &&
      (!q || `${p.id} ${p.title} ${p.approaches} ${p.topics.join(" ")}`.toLowerCase().includes(q)));
    if (filters.sort === "level") out.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.id - b.id);
    if (filters.sort === "ac") out.sort((a, b) => b.acRate - a.acRate);
    if (filters.sort === "hard") out.sort((a, b) => a.acRate - b.acRate);
    return out;
  }, [problems, filters, ids]);

  const count = (l: string) => problems.filter((p) => p.level === l).length;
  const filtered = Boolean(filters.q || filters.level !== "all" || filters.topic !== "all" || filters.status !== "all");
  const progressPct = problems.length ? Math.round((ids.length / problems.length) * 100) : 0;

  return (
    <div className="hero-backdrop flex-1">
      <div className="mx-auto w-full max-w-6xl px-4 pb-20">
        {/* Hero */}
        <section className="grid gap-8 pt-10 pb-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border bg-card/90 px-3 py-1 text-xs font-medium text-muted-foreground shadow-2xs">
              <Sparkles className="size-3.5 text-[var(--brand)]" />
              <span>{problems.length} bài LeetCode · Bộ dữ liệu mô phỏng đa kích thước</span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Make LeetCode <span className="text-[var(--brand)]">visual</span> &amp; easy.
            </h1>
            <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Xem chuyển động thuật toán trực quan từng bước với bộ dữ liệu lớn, giải thích tiếng Việt mạch lạc, mã nguồn Java đã kiểm thử và tùy chỉnh dữ liệu ngay trên trình duyệt.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Button
                className="bg-[var(--brand)] text-white shadow-xs hover:bg-[var(--brand)]/90"
                onClick={() => go(`/p/${problems[Math.floor(Math.random() * problems.length)].slug}`)}
              >
                <Shuffle /> Bài ngẫu nhiên
              </Button>
              <Button variant="outline" className="bg-card" onClick={() => go("/topics")}>
                <Layers /> Học theo chủ đề
              </Button>
            </div>
          </div>

          <div className="w-full rounded-2xl border bg-card/95 p-4 shadow-xs lg:w-[340px]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">Tiến độ luyện tập</span>
              <span className="font-mono font-medium tabular-nums">
                {ids.length}/{problems.length} <span className="text-muted-foreground">({progressPct}%)</span>
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-[var(--viz-ok)] transition-[width] duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <dl className="mt-4 grid grid-cols-4 divide-x border-t pt-3 text-center">
              {[
                ["Easy", count("Easy"), LEVEL_TEXT.Easy],
                ["Medium", count("Medium"), LEVEL_TEXT.Medium],
                ["Hard", count("Hard"), LEVEL_TEXT.Hard],
                ["Mô phỏng", vizCount ?? "…", "text-[var(--brand)]"],
              ].map(([label, value, cls]) => (
                <div key={label as string} className="px-2">
                  <dd className={cn("text-xl font-semibold tabular-nums", cls as string)}>{value}</dd>
                  <dt className="mt-0.5 text-[11px] text-muted-foreground">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Featured Visual Simulations (shown when no search/filter active) */}
        {!filtered && (
          <section className="mb-8">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Mô phỏng trực quan nổi bật</h2>
              <span className="text-xs text-muted-foreground">Chọn nhanh để xem chuyển động dữ liệu lớn</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {SHOWCASE.map((item) => {
                const p = bySlug.get(item.slug);
                if (!p) return null;
                return (
                  <a
                    key={item.slug}
                    href={`/p/${p.slug}`}
                    className="group flex flex-col justify-between rounded-xl border bg-card/90 p-3.5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[var(--brand)]/50 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-md bg-[var(--brand-soft)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--brand)]">
                        {item.tag}
                      </span>
                      <span className={cn("rounded-full px-2 py-0.5 text-[10.5px] font-medium", LEVEL_BADGE[p.level])}>
                        {p.level}
                      </span>
                    </div>
                    <div className="mt-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold group-hover:text-[var(--brand)] transition-colors">
                          {p.id}. {p.title}
                        </span>
                        <ArrowRight className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Filter Bar */}
        <div className="z-30 -mx-4 flex flex-wrap items-center gap-2 border-y bg-background/90 px-4 py-2.5 backdrop-blur-md md:sticky md:top-14">
          <div className="relative min-w-52 flex-1">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={filters.q}
              onChange={(e) => setFilters({ q: e.target.value })}
              placeholder="Tìm theo tên, số bài, kỹ thuật…"
              aria-label="Tìm bài"
              className="bg-card pl-9"
            />
          </div>
          <ToggleGroup
            type="single"
            variant="outline"
            value={filters.level}
            onValueChange={(v) => v && setFilters({ level: v })}
            aria-label="Độ khó"
            className="bg-card"
          >
            {["all", "Easy", "Medium", "Hard"].map((l) => (
              <ToggleGroupItem key={l} value={l} className="text-xs">
                {l === "all" ? "Tất cả" : l}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Select value={filters.topic} onValueChange={(v) => setFilters({ topic: v })}>
            <SelectTrigger aria-label="Chủ đề" className="w-44 bg-card"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Mọi chủ đề</SelectItem>
              {topics.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filters.status} onValueChange={(v) => setFilters({ status: v })}>
            <SelectTrigger aria-label="Trạng thái" className="w-32 bg-card"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Mọi bài</SelectItem>
              <SelectItem value="todo">Chưa học</SelectItem>
              <SelectItem value="learned">Đã học</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filters.sort} onValueChange={(v) => setFilters({ sort: v })}>
            <SelectTrigger aria-label="Sắp xếp" className="w-36 bg-card"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="id">Theo số bài</SelectItem>
              <SelectItem value="level">Theo độ khó</SelectItem>
              <SelectItem value="ac">Dễ làm trước</SelectItem>
              <SelectItem value="hard">Khó làm trước</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between py-3 text-xs text-muted-foreground">
          <span>
            Hiển thị <strong className="font-medium text-foreground">{shown.length}</strong> bài · đã học {ids.length}/{problems.length}
          </span>
          {filtered && (
            <Button variant="ghost" size="xs" onClick={() => setFilters({ q: "", level: "all", topic: "all", status: "all" })}>
              <X className="size-3.5" /> Xoá bộ lọc
            </Button>
          )}
        </div>

        {/* Problem Table */}
        <div className="overflow-hidden rounded-2xl border bg-card shadow-2xs">
          <div className="hidden items-center gap-3 border-b bg-muted/40 px-4 py-2.5 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase sm:flex">
            <span className="w-[18px] shrink-0" />
            <span className="w-11 shrink-0">#</span>
            <span className="min-w-0 flex-1">Bài toán &amp; Kỹ thuật</span>
            <span className="hidden w-52 shrink-0 lg:block">Chủ đề</span>
            <span className="w-12 shrink-0 text-right">AC</span>
            <span className="w-[70px] shrink-0 text-right">Độ khó</span>
            <span className="w-7 shrink-0 text-right" />
          </div>
          <div className="divide-y">
            {shown.map((p) => {
              const done = isLearned(p.id);
              return (
                <div key={p.slug} className="group flex items-center gap-3 px-4 transition-colors hover:bg-muted/45">
                  <button
                    onClick={() => toggle(p.id)}
                    aria-label={done ? "Bỏ đánh dấu đã học" : "Đánh dấu đã học"}
                    aria-pressed={done}
                    className={cn(
                      "flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-all",
                      done
                        ? "border-[var(--viz-ok)] bg-[var(--viz-ok)] text-white shadow-2xs"
                        : "border-muted-foreground/35 bg-background hover:border-foreground/60",
                    )}
                  >
                    {done && <Check className="size-3" strokeWidth={3} />}
                  </button>
                  <a href={`/p/${p.slug}`} className="flex min-w-0 flex-1 items-center gap-3 py-3">
                    <span className="w-11 shrink-0 font-mono text-xs text-muted-foreground tabular-nums">{p.id}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium transition-colors group-hover:text-[var(--brand)]">{p.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">{p.approaches || p.topics.join(" · ")}</span>
                    </span>
                    <span className="hidden w-52 shrink-0 flex-wrap justify-end gap-1 lg:flex">
                      {p.topics.slice(0, 2).map((t) => (
                        <span key={t} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </span>
                    <span className="hidden w-12 shrink-0 text-right font-mono text-xs text-muted-foreground tabular-nums sm:block">
                      {Math.round(p.acRate)}%
                    </span>
                    <span className="flex w-[70px] shrink-0 justify-end">
                      <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", LEVEL_BADGE[p.level])}>
                        {p.level}
                      </span>
                    </span>
                    <span className="flex w-7 shrink-0 justify-end">
                      {viz?.has(p.slug) && (
                        <span className="flex size-6 items-center justify-center rounded-md bg-muted/70 text-muted-foreground transition-colors group-hover:bg-[var(--brand)] group-hover:text-white">
                          <Play aria-label="Có mô phỏng" className="size-3 fill-current" />
                        </span>
                      )}
                    </span>
                  </a>
                </div>
              );
            })}
            {!shown.length && <p className="p-10 text-center text-sm text-muted-foreground">Không có bài nào khớp với bộ lọc hiện tại.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
