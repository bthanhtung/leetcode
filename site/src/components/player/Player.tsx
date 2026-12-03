import hljs from "highlight.js/lib/core";
import java from "highlight.js/lib/languages/java";
import {
  ChevronDown,
  ChevronFirst,
  ChevronLast,
  ChevronUp,
  CircleAlert,
  Database,
  Expand,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Shrink,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Frame, VizApi, VizDef } from "@/hooks/use-viz";
import { cn } from "@/lib/utils";
import { FitStage } from "./Stage";

hljs.registerLanguage("java", java);

const SPEEDS = [
  { value: "1100", label: "0.5×" },
  { value: "550", label: "1×" },
  { value: "275", label: "2×" },
  { value: "135", label: "4×" },
  { value: "65", label: "8×" },
  { value: "30", label: "16×" },
];

const LEGEND = [
  ["cur", "Đang xét"],
  ["ok", "Đúng / Chốt"],
  ["bad", "Sai / Loại"],
  ["mark", "Tham chiếu"],
  ["win", "Vùng xét"],
];

const fmt = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));

/** Renders `code` spans inside a message. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/`([^`]+)`/).map((part, i) =>
        i % 2 ? (
          <code key={i} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.88em] font-medium text-foreground">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Keeps `child` visible by scrolling only its own panel, never the page. */
function keepVisible(panel: HTMLElement | null, child: HTMLElement | null) {
  if (!panel || !child) return;
  const top = child.offsetTop - panel.offsetTop;
  if (top < panel.scrollTop) panel.scrollTop = top - 8;
  else if (top + child.offsetHeight > panel.scrollTop + panel.clientHeight) {
    panel.scrollTop = top + child.offsetHeight - panel.clientHeight + 8;
  }
}

function CodePanel({ code, line }: { code: string; line?: number }) {
  const lines = useMemo(
    () => code.replace(/\n$/, "").split("\n").map((l) => hljs.highlight(l || " ", { language: "java", ignoreIllegals: true }).value),
    [code],
  );
  const panel = useRef<HTMLDivElement>(null);
  const active = useRef<HTMLDivElement>(null);
  useEffect(() => keepVisible(panel.current, active.current), [line]);
  return (
    <div ref={panel} className="thin-scroll relative h-full overflow-auto py-1.5 font-mono text-[12.5px] leading-5">
      {lines.map((html, i) => {
        const isCur = i + 1 === line;
        return (
          <div
            key={i}
            ref={isCur ? active : undefined}
            className={cn(
              "flex min-w-max border-l-2 border-transparent pr-3 transition-colors",
              isCur && "border-[var(--viz-cur)] bg-[var(--viz-cur-soft)] font-medium",
            )}
          >
            <span className={cn("w-9 shrink-0 select-none pr-2 text-right tabular-nums", isCur ? "text-[var(--viz-cur)]" : "text-muted-foreground/55")}>
              {isCur ? "▸" : i + 1}
            </span>
            <span className="whitespace-pre" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        );
      })}
    </div>
  );
}

function VarsPanel({ vars, prev }: { vars?: Record<string, unknown>; prev?: Record<string, unknown> }) {
  const entries = Object.entries(vars ?? {});
  if (!entries.length) return <p className="p-3 text-xs text-muted-foreground">Bước này không có biến nào đáng chú ý.</p>;
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 p-3 font-mono text-[12.5px]">
      {entries.map(([k, v]) => {
        const curText = fmt(v);
        const prevText = prev !== undefined && k in prev ? fmt(prev[k]) : undefined;
        const changed = prevText !== undefined && prevText !== curText;
        return (
          <div key={k} className="contents">
            <dt className="self-center text-xs text-muted-foreground">{k}</dt>
            <dd className="flex flex-wrap items-center gap-1.5 break-all">
              <span
                key={curText}
                className={cn(
                  "pop rounded px-1.5 py-0.5",
                  changed ? "bg-[var(--viz-cur-soft)] font-semibold text-[var(--viz-cur)]" : "bg-muted/60",
                )}
              >
                {curText}
              </span>
              {changed && prevText.length <= 16 && (
                <span className="text-[11px] text-muted-foreground/70 line-through">{prevText}</span>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function LogPanel({ frames, index, onPick }: { frames: Frame[]; index: number; onPick: (i: number) => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const active = useRef<HTMLButtonElement>(null);
  useEffect(() => keepVisible(panel.current, active.current), [index]);
  return (
    <div ref={panel} className="thin-scroll relative h-full overflow-auto p-1.5">
      {frames.slice(0, index + 1).map((f, i) => (
        <button
          key={i}
          ref={i === index ? active : undefined}
          onClick={() => onPick(i)}
          className={cn(
            "flex w-full items-start gap-2 rounded-md px-2 py-1 text-left text-[12px] transition-colors hover:bg-muted",
            i === index && "bg-[var(--viz-cur-soft)] font-medium text-foreground",
          )}
        >
          <span className="w-7 shrink-0 text-right font-mono text-[11px] text-muted-foreground tabular-nums">{i + 1}</span>
          {f.key && <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--viz-mark)]" />}
          <span className="min-w-0 leading-snug"><Rich text={f.msg ?? "—"} /></span>
        </button>
      ))}
    </div>
  );
}

function InputPopover({ def, text, error, onRun }: { def: VizDef; text: string; error: string; onRun: (text: string) => void }) {
  const [draft, setDraft] = useState(text);
  const [open, setOpen] = useState(false);
  useEffect(() => setDraft(text), [text]);
  useEffect(() => { if (error) setOpen(true); }, [error]);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="xs" className="h-7 gap-1.5 bg-background text-xs">
          <SlidersHorizontal className="size-3.5" />
          <span className="hidden sm:inline">Tùy chỉnh</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(29rem,calc(100vw-2rem))] space-y-3 rounded-xl">
        <div>
          <div className="text-sm font-semibold">Tùy chỉnh dữ liệu vào</div>
          <p className="mt-0.5 text-xs text-muted-foreground">Mỗi dòng một biến dạng <code>tên = giá trị JSON</code>. Hỗ trợ dữ liệu lớn tới 8.000 bước.</p>
        </div>
        <Textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          spellCheck={false}
          rows={Math.min(10, Math.max(3, draft.split("\n").length + 1))}
          className="font-mono text-[12.5px] leading-relaxed"
        />
        {error && (
          <p className="flex gap-1.5 rounded-lg border border-destructive/30 bg-destructive/10 p-2 text-xs text-destructive">
            <CircleAlert className="mt-px size-3.5 shrink-0" />
            {error}
          </p>
        )}
        {def.presets?.length ? (
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium text-muted-foreground">Bộ dữ liệu có sẵn</div>
            <div className="flex flex-wrap gap-1.5">
              {def.presets.map((p) => (
                <Button
                  key={p.label}
                  size="xs"
                  variant={text.trim() === p.input.trim() ? "default" : "secondary"}
                  onClick={() => { setDraft(p.input); onRun(p.input); setOpen(false); }}
                >
                  {p.label}
                </Button>
              ))}
            </div>
          </div>
        ) : null}
        <div className="flex items-center gap-2 pt-1">
          <Button size="sm" className="bg-[var(--brand)] text-white hover:bg-[var(--brand)]/90" onClick={() => { onRun(draft); }}>
            Chạy mô phỏng
          </Button>
          <Button size="sm" variant="ghost" onClick={() => { setDraft(def.input); onRun(def.input); }}>
            <RotateCcw className="size-3.5" /> Mặc định
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function Icon({ tip, shortcut, ...props }: React.ComponentProps<typeof Button> & { tip: string; shortcut?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={tip} {...props} />
      </TooltipTrigger>
      <TooltipContent className="flex items-center gap-2">
        {tip}
        {shortcut && <Kbd>{shortcut}</Kbd>}
      </TooltipContent>
    </Tooltip>
  );
}

export function Player({ viz, slug, focus, onFocus }: { viz: VizApi; slug: string; focus: boolean; onFocus: () => void }) {
  const def = viz.registry[slug];
  const [text, setText] = useState(def.input);
  const [error, setError] = useState("");
  const [trace, setTrace] = useState<{ frames: Frame[]; result: unknown }>({ frames: [], result: undefined });
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState("550");
  const [showInspector, setShowInspector] = useState(true);

  const run = useCallback((input: string) => {
    setText(input);
    setPlaying(false);
    try {
      const t = viz.trace(def, viz.parseInput(input));
      setError("");
      setTrace(t.frames.length ? t : { frames: [{ msg: "Không có bước nào." }], result: t.result });
      setIndex(0);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, [viz, def]);

  useEffect(() => run(def.input), [run, def.input]);

  const { frames, result } = trace;
  const last = Math.max(0, frames.length - 1);
  const frame = frames[index] ?? {};
  const atEnd = index >= last;

  useEffect(() => {
    if (!playing) return;
    if (atEnd) { setPlaying(false); return; }
    const t = setTimeout(() => setIndex((i) => i + 1), Number(speed));
    return () => clearTimeout(t);
  }, [playing, index, speed, atEnd]);

  const jump = useCallback((i: number) => { setPlaying(false); setIndex(Math.max(0, Math.min(last, i))); }, [last]);
  const toggle = useCallback(() => {
    setPlaying((p) => {
      if (!p && atEnd) setIndex(0);
      return !p;
    });
  }, [atEnd]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as Partial<HTMLElement>;
      if (el.closest?.("input, textarea, select, [role=dialog], [role=listbox], [role=slider]") || e.metaKey || e.ctrlKey) return;
      if (e.key === "ArrowRight") { e.preventDefault(); setPlaying(false); setIndex((i) => Math.min(last, i + 1)); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); setPlaying(false); setIndex((i) => Math.max(0, i - 1)); }
      else if (e.key === " ") { e.preventDefault(); toggle(); }
      else if (e.key === "r" || e.key === "R") { e.preventDefault(); jump(0); }
      else if (e.key === "f" || e.key === "F") onFocus();
      else if (e.key === "[") {
        setSpeed((cur) => {
          const idx = SPEEDS.findIndex((s) => s.value === cur);
          return SPEEDS[Math.max(0, idx - 1)].value;
        });
      } else if (e.key === "]") {
        setSpeed((cur) => {
          const idx = SPEEDS.findIndex((s) => s.value === cur);
          return SPEEDS[Math.min(SPEEDS.length - 1, idx + 1)].value;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [last, toggle, jump, onFocus]);

  const marks = useMemo(() => frames.flatMap((f, i) => (f.key ? [i] : [])), [frames]);
  const presets = def.presets ?? [];
  const activePreset = presets.find((p) => p.input.trim() === text.trim())?.label;
  const pct = last > 0 ? Math.round((index / last) * 100) : 100;

  return (
    <div className="@container flex h-full min-h-0 flex-col bg-card">
      {/* Top Workbench Header */}
      <div className="flex h-11 shrink-0 items-center gap-2 border-b bg-card px-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold tracking-tight">Mô phỏng</span>
          <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
            {frames.length} bước
          </span>
        </div>

        {/* Inline Legend on wider panes */}
        <div className="hidden min-w-0 items-center gap-2.5 overflow-hidden pl-2 text-[11px] text-muted-foreground @3xl:flex">
          {LEGEND.map(([tone, label]) => (
            <span key={tone} className="flex items-center gap-1 whitespace-nowrap">
              <span data-tone={tone} className="tone-box size-2.5 rounded-[3px]" />
              {label}
            </span>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1">
          {/* Compact Legend Popover on narrower panes */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon-xs" aria-label="Chú giải màu" className="text-muted-foreground @3xl:hidden">
                <HelpCircle className="size-3.5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-52 space-y-2 p-3 text-xs">
              <div className="font-semibold">Chú giải trạng thái</div>
              <div className="space-y-1.5">
                {LEGEND.map(([tone, label]) => (
                  <div key={tone} className="flex items-center gap-2">
                    <span data-tone={tone} className="tone-box size-3 rounded-[3px]" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <InputPopover def={def} text={text} error={error} onRun={run} />
          <Icon
            tip={showInspector ? "Thu gọn mã & biến" : "Hiện mã & biến"}
            onClick={() => setShowInspector((s) => !s)}
          >
            {showInspector ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
          </Icon>
          <div className="hidden lg:block">
            <Icon tip={focus ? "Hiện lại đề bài" : "Toàn màn hình mô phỏng"} shortcut="F" onClick={onFocus}>
              {focus ? <Shrink className="size-4" /> : <Expand className="size-4" />}
            </Icon>
          </div>
        </div>
      </div>

      {/* Quick Multi-Scale Dataset Preset Bar */}
      {presets.length > 0 && (
        <div className="thin-scroll flex shrink-0 items-center gap-1.5 overflow-x-auto border-b bg-muted/35 px-3 py-1.5">
          <span className="flex shrink-0 items-center gap-1 pr-1 text-[11px] font-medium text-muted-foreground">
            <Database className="size-3" />
            Bộ dữ liệu:
          </span>
          {presets.map((p) => {
            const active = activePreset === p.label;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => run(p.input)}
                className={cn(
                  "shrink-0 rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-all",
                  active
                    ? "bg-[var(--brand)] text-white shadow-2xs"
                    : "border border-border/70 bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {p.label}
              </button>
            );
          })}
          {!activePreset && (
            <span className="shrink-0 rounded-md border border-[var(--brand)]/40 bg-[var(--brand-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--brand)]">
              Tùy chỉnh
            </span>
          )}
        </div>
      )}

      {/* Stage */}
      <FitStage frame={frame} run={trace} />

      {/* Step Narration Bar */}
      <div className="relative flex min-h-14 shrink-0 items-center gap-3 border-t bg-card px-4 py-2.5 text-sm">
        <div
          className="pointer-events-none absolute top-0 left-0 h-[2px] bg-[var(--brand)] transition-[width] duration-200"
          style={{ width: `${pct}%` }}
        />
        <Badge variant="secondary" className="shrink-0 font-mono text-xs tabular-nums">
          {index + 1}/{frames.length}
        </Badge>
        {frame.key && (
          <span className="hidden shrink-0 items-center gap-1 rounded-full bg-[var(--viz-mark-soft)] px-2 py-0.5 text-[11px] font-medium text-amber-800 sm:inline-flex dark:text-amber-300">
            <Sparkles className="size-3" /> Mốc
          </span>
        )}
        <div className="min-w-0 flex-1 text-[13.5px] leading-snug" aria-live="polite">
          <Rich text={frame.msg ?? ""} />
        </div>
        {atEnd && result !== undefined && (
          <div
            className="ml-auto max-w-[42%] shrink-0 truncate rounded-lg border border-[var(--viz-ok)]/60 bg-[var(--viz-ok-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--viz-ok)]"
            title={fmt(result)}
          >
            KQ = {fmt(result)}
          </div>
        )}
      </div>

      {/* Compact vars bar on narrow viewports */}
      {frame.vars && (
        <div className="thin-scroll flex shrink-0 gap-3 overflow-x-auto border-t bg-muted/25 px-4 py-1.5 font-mono text-xs whitespace-nowrap @xl:hidden">
          {Object.entries(frame.vars).map(([k, v]) => (
            <span key={k}>
              <span className="text-muted-foreground">{k}=</span>
              <span className="font-medium">{fmt(v)}</span>
            </span>
          ))}
        </div>
      )}

      {/* Collapsible Code + Variables + Log Inspector */}
      {showInspector && (
        <div className="grid h-40 shrink-0 grid-cols-1 border-t bg-background/50 @xl:h-48 @xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="min-h-0 @xl:border-r">
            {def.code ? <CodePanel code={def.code} line={frame.line} /> : <div className="p-3 text-sm text-muted-foreground">Chưa có mã giả.</div>}
          </div>
          <Tabs defaultValue="vars" className="hidden min-h-0 gap-0 @xl:flex">
            <TabsList variant="line" className="h-9 w-full shrink-0 justify-start border-b bg-card/50 px-2">
              <TabsTrigger value="vars" className="flex-none text-xs">Biến</TabsTrigger>
              <TabsTrigger value="log" className="flex-none text-xs">Nhật ký ({index + 1})</TabsTrigger>
            </TabsList>
            <TabsContent value="vars" className="thin-scroll min-h-0 overflow-auto">
              <VarsPanel vars={frame.vars} prev={frames[index - 1]?.vars} />
            </TabsContent>
            <TabsContent value="log" className="min-h-0">
              <LogPanel frames={frames} index={index} onPick={jump} />
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* Playback Controls */}
      <div className="flex h-14 shrink-0 items-center gap-1 border-t bg-card px-3">
        <Icon tip="Về đầu" shortcut="R" onClick={() => jump(0)} disabled={index === 0}><ChevronFirst className="size-4" /></Icon>
        <Icon tip="Lùi một bước" shortcut="←" onClick={() => jump(index - 1)} disabled={index === 0}><SkipBack className="size-4" /></Icon>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              aria-label={playing ? "Dừng" : "Chạy"}
              onClick={toggle}
              className="mx-0.5 size-9 rounded-full bg-[var(--brand)] text-white shadow-xs hover:bg-[var(--brand)]/90"
            >
              {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 translate-x-px fill-current" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent className="flex items-center gap-2">
            {playing ? "Tạm dừng" : "Chạy tự động"}
            <Kbd>Space</Kbd>
          </TooltipContent>
        </Tooltip>
        <Icon tip="Tiến một bước" shortcut="→" onClick={() => jump(index + 1)} disabled={atEnd}><SkipForward className="size-4" /></Icon>
        <Icon tip="Tới cuối" onClick={() => jump(last)} disabled={atEnd}><ChevronLast className="size-4" /></Icon>
        <div className="relative mx-3 flex-1">
          <Slider
            aria-label="Tiến trình"
            min={0}
            max={Math.max(1, last)}
            step={1}
            value={[index]}
            onValueChange={([v]) => jump(v)}
          />
          {marks.length <= 80 &&
            marks.map((m) => (
              <span
                key={m}
                className="pointer-events-none absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--viz-mark)] ring-1 ring-card"
                style={{ left: `${(m / Math.max(1, last)) * 100}%` }}
              />
            ))}
        </div>
        <Select value={speed} onValueChange={setSpeed}>
          <SelectTrigger size="sm" aria-label="Tốc độ" className="h-8 w-[4.75rem] bg-background font-mono text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SPEEDS.map((s) => (
              <SelectItem key={s.value} value={s.value} className="font-mono text-xs">
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
