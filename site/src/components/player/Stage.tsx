/* Draws one frame. Elements keep stable keys between frames so colours and positions animate cleanly. */
import { Maximize2, Minus, Plus } from "lucide-react";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { Frame } from "@/hooks/use-viz";
import { cn } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;

const fmt = (v: unknown) => (v === null || v === undefined ? "" : typeof v === "string" ? v : JSON.stringify(v));

const PTR_COLORS = [
  "bg-[var(--viz-cur)] text-white",
  "bg-[var(--viz-ok)] text-white",
  "bg-[var(--viz-mark)] text-neutral-950",
  "bg-[var(--viz-bad)] text-white",
  "bg-foreground text-background",
];

function ptrColor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PTR_COLORS[h % PTR_COLORS.length];
}

function Label({ children, count }: { children?: string; count?: number }) {
  if (!children && count === undefined) return null;
  return (
    <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-medium tracking-wide text-muted-foreground">
      {children && <span>{children}</span>}
      {count !== undefined && (
        <span className="rounded bg-muted px-1.5 py-px text-[10px] font-normal text-muted-foreground tabular-nums">
          {count}
        </span>
      )}
    </div>
  );
}

function Value({ v }: { v: unknown }) {
  const text = fmt(v);
  return <span key={text} className="pop">{text}</span>;
}

/** SVGs keep their natural size so labels stay readable; only very wide drawings shrink, then the stage scrolls. */
const svgWidth = (w: number) => (w > 980 ? Math.max(w * 0.68, 980) : w);

function ArrayView({ a }: { a: Any }) {
  const values: unknown[] = a.values ?? [];
  const n = values.length;
  const hl = a.hl ?? {};
  const [rl, rr] = a.range ?? [-1, -2];
  const longest = Math.max(1, ...values.map((v) => fmt(v).length));
  const ultra = n > 30 && longest <= 3;
  const compact = !ultra && n > 18 && longest <= 3;
  const cell = a.bars
    ? Math.max(16, Math.min(40, Math.floor(820 / Math.max(1, n)) - 3))
    : ultra
      ? Math.max(20, longest * 7 + 8)
      : compact
        ? Math.max(26, longest * 7.5 + 10)
        : Math.max(a.small ? 30 : 40, longest * 8 + 14);
  const gap = a.bars ? (n > 28 ? 2 : 3) : ultra ? 2 : compact ? 3 : 4;
  const nums = values.filter((v): v is number => typeof v === "number");
  const max = Math.max(
    1,
    ...nums.map(Math.abs),
    ...(a.water ?? []).map((w: number, i: number) => w + Math.max(0, Number(values[i]) || 0)),
  );
  const barH = 168;
  const toneOf = (i: number) => {
    if (hl[i]) return hl[i];
    if (i >= rl && i <= rr) return "win";
    if (a.dimOutside && (i < rl || i > rr)) return "dim";
    return "base";
  };
  const pills: { name: string; i: number; row: number }[] = [];
  for (const [i, raw] of Object.entries(a.ptr ?? {})) {
    (Array.isArray(raw) ? raw : [raw]).forEach((name: string, row: number) => pills.push({ name, i: Number(i), row }));
  }
  const rows = pills.reduce((m, p) => Math.max(m, p.row + 1), 0);
  const showBarVals = cell >= 20;

  return (
    <div className="max-w-full">
      <Label count={n > 0 ? n : undefined}>{a.label}</Label>
      <div className="relative w-max" style={{ paddingBottom: rows ? rows * 21 + 6 : 0 }}>
        <div className={cn("flex items-end", a.bars && "border-b border-border/80 pb-0.5")} style={{ gap }}>
          {!n && <div className="rounded-lg border border-dashed px-3 py-2 text-sm text-muted-foreground">∅</div>}
          {values.map((v, i) => (
            <div key={i} data-tone={toneOf(i)} className="flex flex-col items-center" style={{ width: cell }}>
              {!a.noIndex && (
                <div className={cn("mb-0.5 font-mono text-muted-foreground/80 tabular-nums", ultra || (a.bars && n > 26) ? "text-[9px]" : "text-[10px]")}>
                  {a.indexLabels ? a.indexLabels[i] : i}
                </div>
              )}
              {a.bars ? (
                <>
                  <div className="flex w-full flex-col justify-end" style={{ height: barH }}>
                    {a.water?.[i] > 0 && (
                      <div
                        className="w-full rounded-t-[2px] border-t border-sky-400/70 bg-sky-400/35 transition-[height] duration-300 ease-out dark:bg-sky-400/40"
                        style={{ height: (a.water[i] / max) * barH }}
                      />
                    )}
                    <div
                      className="tone-box w-full rounded-t-[4px] transition-[height] duration-300 ease-out"
                      style={{ height: Math.max(Number(v) > 0 ? 3 : 0, (Math.max(0, Number(v) || 0) / max) * barH) }}
                    />
                  </div>
                  {showBarVals && (
                    <div className={cn("mt-1 font-mono tabular-nums", n > 24 ? "text-[9.5px]" : "text-[11px]")}>
                      <Value v={v} />
                    </div>
                  )}
                </>
              ) : (
                <div
                  className={cn(
                    "tone-box flex items-center justify-center rounded-md font-mono font-medium tabular-nums",
                    ultra ? "text-[11px]" : compact ? "text-xs" : "text-sm",
                  )}
                  style={{ width: cell, height: ultra ? 26 : compact ? 30 : a.small ? 30 : 40 }}
                >
                  <Value v={v} />
                </div>
              )}
            </div>
          ))}
        </div>
        {pills.map((p) => (
          <div
            key={p.name}
            className={cn(
              "ptr-pill absolute -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-px font-mono text-[10px] font-semibold leading-4 shadow-xs",
              ptrColor(p.name),
            )}
            style={{ left: p.i * (cell + gap) + cell / 2, bottom: (rows - 1 - p.row) * 21 }}
          >
            {p.name}
          </div>
        ))}
      </div>
    </div>
  );
}

function GridView({ g }: { g: Any }) {
  const hl = g.hl ?? {};
  const rows = g.cells.length;
  const cols = g.cells[0]?.length ?? 0;
  const longest = Math.max(1, ...g.cells.flat().map((v: unknown) => fmt(v).length));
  const dense = cols >= 10 || rows >= 10;
  const medium = !dense && (cols >= 7 || rows >= 7);
  const base = dense ? 26 : medium ? 30 : 35;
  const size = Math.max(base, longest * (dense ? 6.5 : 8) + (dense ? 8 : 12));
  return (
    <div className="max-w-full">
      <Label count={rows && cols ? undefined : undefined}>{g.label ? `${g.label} (${rows}×${cols})` : undefined}</Label>
      <table className={cn("border-separate font-mono", dense ? "border-spacing-[2px] text-[11px]" : medium ? "border-spacing-[2.5px] text-xs" : "border-spacing-[3px] text-[13px]")}>
        <tbody>
          {g.colHead && (
            <tr>
              {g.rowHead && <th />}
              {g.colHead.map((h: unknown, i: number) => (
                <th key={i} className="pb-0.5 font-normal text-muted-foreground">{fmt(h)}</th>
              ))}
            </tr>
          )}
          {g.cells.map((row: unknown[], r: number) => (
            <tr key={r}>
              {g.rowHead && <th className="pr-1.5 text-right font-normal text-muted-foreground">{fmt(g.rowHead[r])}</th>}
              {row.map((v, c) => (
                <td
                  key={c}
                  data-tone={hl[`${r},${c}`] ?? "base"}
                  className="tone-box rounded-[5px] text-center font-medium tabular-nums"
                  style={{ minWidth: size, height: base }}
                >
                  <Value v={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ArrowDefs({ id }: { id: string }) {
  const tones = [
    ["", "viz-arrow"],
    ["-cur", "viz-arrow-cur"],
    ["-ok", "viz-arrow-ok"],
    ["-bad", "viz-arrow-bad"],
    ["-mark", "viz-arrow-mark"],
  ];
  return (
    <defs>
      {tones.map(([suffix, cls]) => (
        <marker key={suffix} id={`${id}${suffix}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className={cls} />
        </marker>
      ))}
    </defs>
  );
}

function markerFor(id: string, tone?: string) {
  if (tone === "cur" || tone === "ok" || tone === "bad" || tone === "mark") return `url(#${id}-${tone})`;
  return `url(#${id})`;
}

function ListView({ L }: { L: Any }) {
  const id = useId();
  const n = L.vals.length;
  const dense = n > 11;
  const gap = dense ? 68 : 82;
  const nodeW = dense ? 42 : 48;
  const width = Math.max(1, n) * gap + 12;
  const y = 56;
  const hl = L.hl ?? {};
  const ptr = L.ptr ?? {};
  const x = (i: number) => 12 + i * gap;
  return (
    <div className="max-w-full">
      <Label count={n}>{L.label ?? "list"}</Label>
      <svg viewBox={`0 0 ${width} 130`} width={svgWidth(width)} className="max-w-none overflow-visible">
        <ArrowDefs id={id} />
        {L.vals.map((_: unknown, i: number) => {
          const j = L.next[i];
          if (j === -1 || j === undefined || j === null) return null;
          const a = x(i), b = x(j);
          const d = j === i + 1
            ? `M ${a + nodeW} ${y} L ${b - 3} ${y}`
            : j === i - 1
              ? `M ${a} ${y - 8} Q ${(a + b + nodeW) / 2} ${y - 44} ${b + nodeW} ${y - 8}`
              : `M ${a + nodeW / 2} ${y + 18} C ${a + nodeW / 2} ${y + 68}, ${b + nodeW / 2} ${y + 68}, ${b + nodeW / 2} ${y + 22}`;
          return <path key={i} d={d} className="viz-edge" markerEnd={markerFor(id)} />;
        })}
        {L.vals.map((v: unknown, i: number) => {
          const names = ptr[i] ? (Array.isArray(ptr[i]) ? ptr[i] : [ptr[i]]).join(" · ") : "";
          return (
            <g key={i} data-tone={hl[i] ?? "base"} className="tone-node">
              <rect x={x(i)} y={y - 18} width={nodeW} height={36} rx={9} />
              <text x={x(i) + nodeW / 2} y={y + 5} fontSize={dense ? 12.5 : 14}>{fmt(v)}</text>
              {names && (
                <text x={x(i) + nodeW / 2} y={y - 27} fontSize={10.5} style={{ fill: "var(--viz-cur)", fontWeight: 600 }}>
                  {names}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function TreeView({ t }: { t: Any }) {
  if (t.root === -1) return <div><Label>{t.label}</Label><div className="rounded-lg border border-dashed px-3 py-2 text-sm text-muted-foreground">cây rỗng</div></div>;
  const pos: Record<number, { x: number; y: number }> = {};
  let order = 0;
  let depth = 0;
  const walk = (id: number, d: number) => {
    if (id === -1) return;
    walk(t.nodes[id].l, d + 1);
    pos[id] = { x: order++, y: d };
    depth = Math.max(depth, d);
    walk(t.nodes[id].r, d + 1);
  };
  walk(t.root, 0);
  const dense = order > 16;
  const r = dense ? 16 : 18;
  const gx = dense ? 40 : 48;
  const gy = dense ? 56 : 64;
  const width = order * gx + 48;
  const height = (depth + 1) * gy + 16;
  const P = (id: number) => ({ x: 32 + pos[id].x * gx, y: 26 + pos[id].y * gy });
  const hl = t.hl ?? {};
  const tag = t.tag ?? t.label2 ?? {};
  const ids = Object.keys(pos).map(Number);
  return (
    <div className="max-w-full">
      <Label count={ids.length}>{typeof t.label === "string" ? t.label : undefined}</Label>
      <svg viewBox={`0 0 ${width} ${height}`} width={svgWidth(width)} className="max-w-none overflow-visible">
        {ids.flatMap((id) =>
          [t.nodes[id].l, t.nodes[id].r]
            .filter((c: number) => c !== -1)
            .map((c: number) => {
              const a = P(id), b = P(c);
              const my = (a.y + b.y) / 2;
              return (
                <path
                  key={`${id}-${c}`}
                  d={`M ${a.x} ${a.y} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`}
                  className="viz-edge"
                  data-tone={hl[`${id}-${c}`]}
                />
              );
            }),
        )}
        {ids.map((id) => {
          const p = P(id);
          const text = fmt(t.nodes[id].v);
          return (
            <g key={id} data-tone={hl[id] ?? "base"} className="tone-node" style={{ transform: `translate(${p.x}px,${p.y}px)` }}>
              <circle r={r} />
              <text y={4.5} fontSize={text.length > 3 ? 9.5 : dense ? 11.5 : 13}>{text}</text>
              {tag[id] !== undefined && (
                <text x={r + 5} y={-r + 5} fontSize={10} style={{ fill: "var(--viz-cur)", textAnchor: "start", fontWeight: 600 }}>
                  {fmt(tag[id])}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function NaryView({ t }: { t: Any }) {
  if (t.root === -1) return null;
  const pos: Record<number, { x: number; y: number }> = {};
  let leaf = 0, depth = 0;
  const longest = Math.max(1, ...t.nodes.map((n: Any) => fmt(n.v).length));
  const w = Math.max(32, Math.min(longest, 20) * 7.2 + 14);
  const walk = (id: number, d: number): number => {
    depth = Math.max(depth, d);
    const ch: number[] = t.nodes[id].ch;
    const x = ch.length ? ch.map((c) => walk(c, d + 1)).reduce((s, v, _i, all) => s + v / all.length, 0) : leaf++;
    pos[id] = { x, y: d };
    return x;
  };
  walk(t.root, 0);
  const gx = w + 10, gy = 54;
  const width = Math.max(1, leaf) * gx + 12, height = (depth + 1) * gy + 8;
  const P = (id: number) => ({ x: 6 + w / 2 + pos[id].x * gx, y: 20 + pos[id].y * gy });
  const hl = t.hl ?? {};
  const ids = Object.keys(pos).map(Number);
  return (
    <div className="max-w-full">
      <Label count={ids.length}>{t.label}</Label>
      <svg viewBox={`0 0 ${width} ${height}`} width={svgWidth(width)} className="max-w-none overflow-visible">
        {ids.flatMap((id) =>
          t.nodes[id].ch.map((c: number) => {
            const a = P(id), b = P(c);
            return (
              <path
                key={`${id}-${c}`}
                d={`M ${a.x} ${a.y + 14} C ${a.x} ${a.y + 32}, ${b.x} ${b.y - 32}, ${b.x} ${b.y - 14}`}
                className="viz-edge"
              />
            );
          }),
        )}
        {ids.map((id) => {
          const p = P(id);
          return (
            <g key={id} data-tone={hl[id] ?? "base"} className="tone-node" style={{ transform: `translate(${p.x}px,${p.y}px)` }}>
              <rect x={-w / 2} y={-14} width={w} height={28} rx={7} />
              <text y={4} fontSize={11.5}>{fmt(t.nodes[id].v)}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function layered(nodes: Any[], edges: Any[]) {
  const depth: Record<string, number> = {};
  nodes.forEach((n) => (depth[n.id] = 0));
  for (let pass = 0; pass < nodes.length; pass++) {
    for (const e of edges) depth[e.b] = Math.max(depth[e.b], Math.min(depth[e.a] + 1, nodes.length));
  }
  const columns: Record<number, Any[]> = {};
  nodes.forEach((n) => (columns[depth[n.id]] ??= []).push(n));
  const out: Record<string, { x: number; y: number }> = {};
  const height = Math.max(...Object.values(columns).map((c) => c.length));
  for (const [d, col] of Object.entries(columns)) {
    col.forEach((n, i) => (out[n.id] = { x: 40 + Number(d) * 116, y: 36 + (i + (height - col.length) / 2) * 70 }));
  }
  return out;
}

function GraphView({ g }: { g: Any }) {
  const id = useId();
  const nodes: Any[] = g.nodes;
  const n = nodes.length;
  let pos: Record<string, { x: number; y: number }>;
  if (n && nodes[0].x !== undefined) {
    pos = Object.fromEntries(nodes.map((v) => [v.id, { x: 36 + v.x * 74, y: 36 + v.y * 74 }]));
  } else if (g.layout === "layered") {
    pos = layered(nodes, g.edges);
  } else {
    const r = Math.max(90, n * 21);
    pos = Object.fromEntries(
      nodes.map((v, i) => {
        const t = (2 * Math.PI * i) / n - Math.PI / 2;
        return [v.id, { x: r + 40 + r * Math.cos(t), y: r + 40 + r * Math.sin(t) }];
      }),
    );
  }
  const width = Math.max(120, ...Object.values(pos).map((p) => p.x + 48));
  const height = Math.max(90, ...Object.values(pos).map((p) => p.y + 44));
  const hl = g.hl ?? {};
  const tag = g.tag ?? {};
  return (
    <div className="max-w-full">
      <Label count={n}>{g.label}</Label>
      <svg viewBox={`0 0 ${width} ${height}`} width={svgWidth(width)} className="max-w-none overflow-visible">
        <ArrowDefs id={id} />
        {g.edges.map((e: Any, i: number) => {
          const a = pos[e.a], b = pos[e.b];
          if (!a || !b) return null;
          const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
          const ux = dx / len, uy = dy / len;
          const back = g.directed && g.edges.some((o: Any) => o.a === e.b && o.b === e.a);
          const bend = back ? 18 : 0;
          const mx = (a.x + b.x) / 2 - uy * bend, my = (a.y + b.y) / 2 + ux * bend;
          const wx = mx - uy * 11, wy = my + ux * 11;
          return (
            <g key={i}>
              <path
                d={`M ${a.x + ux * 19} ${a.y + uy * 19} Q ${mx} ${my} ${b.x - ux * 21} ${b.y - uy * 21}`}
                className="viz-edge"
                data-tone={e.tone}
                markerEnd={g.directed ? markerFor(id, e.tone) : undefined}
              />
              {e.w !== undefined && (
                <g transform={`translate(${wx},${wy})`}>
                  <rect x={-11} y={-8} width={22} height={15} rx={4} className="fill-card stroke-border" strokeWidth={0.8} />
                  <text y={3.5} fontSize={10} textAnchor="middle" className="fill-foreground font-mono font-medium">
                    {fmt(e.w)}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {nodes.map((v) => {
          const label = fmt(v.label ?? v.id);
          return (
            <g key={v.id} data-tone={hl[v.id] ?? "base"} className="tone-node" style={{ transform: `translate(${pos[v.id].x}px,${pos[v.id].y}px)` }}>
              <circle r={18} />
              <text y={4.5} fontSize={label.length > 3 ? 9.5 : 12.5}>{label}</text>
              {tag[v.id] !== undefined && (
                <text x={22} y={-14} fontSize={10} style={{ fill: "var(--viz-cur)", textAnchor: "start", fontWeight: 600 }}>
                  {fmt(tag[v.id])}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function StackView({ s }: { s: Any }) {
  const values: unknown[] = s.values ?? [];
  const hl = s.hl ?? {};
  const horizontal = s.horizontal;
  return (
    <div className="max-w-full">
      <Label count={values.length}>{s.label}</Label>
      <div
        className={cn(
          "flex min-h-9 min-w-16 gap-1 rounded-xl border border-dashed bg-card/60 p-1.5",
          horizontal ? "flex-row flex-wrap items-center" : "flex-col-reverse items-stretch justify-end",
        )}
      >
        {!values.length && <span className="self-center px-2 text-xs text-muted-foreground">rỗng</span>}
        {values.map((v, i) => (
          <div key={i} data-tone={hl[i] ?? "base"} className="tone-box pop rounded-md px-2 py-0.5 text-center font-mono text-[12.5px] font-medium">
            {fmt(v)}
          </div>
        ))}
      </div>
    </div>
  );
}

function MapView({ m }: { m: Any }) {
  const hl = m.hl ?? {};
  return (
    <div className="min-w-0 max-w-full">
      <Label count={m.entries.length}>{m.label}</Label>
      <div className="flex min-h-9 max-w-2xl min-w-16 flex-wrap gap-1.5 rounded-xl border border-dashed bg-card/60 p-1.5">
        {!m.entries.length && <span className="self-center px-2 text-xs text-muted-foreground">rỗng</span>}
        {m.entries.map(([k, v]: [unknown, unknown], i: number) => (
          <div key={fmt(k) + i} data-tone={hl[fmt(k)] ?? "base"} className="tone-box flex overflow-hidden rounded-md font-mono text-[12px]">
            <span className="px-1.5 py-0.5 font-medium">{fmt(k)}</span>
            {v !== undefined && (
              <span className="border-l border-[var(--t-bd)] px-1.5 py-0.5 opacity-85">
                <Value v={v} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function IntervalView({ g }: { g: Any }) {
  const items: [number, number][] = g.items;
  const hl = g.hl ?? {};
  const lo = Math.min(0, ...items.map((x) => x[0]), ...(g.axis ?? []));
  const hi = Math.max(1, ...items.map((x) => x[1]), ...(g.axis ?? []));
  const span = hi - lo || 1;
  const pct = (v: number) => ((v - lo) / span) * 100;
  const ticks = Array.from({ length: 6 }, (_, i) => Math.round(lo + (span * i) / 5));
  const compact = items.length > 10;

  return (
    <div className="w-[700px] max-w-full">
      <Label count={items.length}>{g.label}</Label>
      <div className="relative rounded-xl border border-dashed bg-card/60 p-3">
        <div className={cn("relative", compact ? "space-y-1" : "space-y-1.5")}>
          {g.cursor !== undefined && (
            <div className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[var(--viz-cur)] transition-[left] duration-300" style={{ left: `${pct(g.cursor)}%` }}>
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 rounded bg-[var(--viz-cur)] px-1 font-mono text-[9.5px] font-semibold text-white">
                {g.cursor}
              </span>
            </div>
          )}
          {items.map(([s, e], i) => (
            <div key={i} className={cn("relative", compact ? "h-5" : "h-6")}>
              <div
                data-tone={hl[i] ?? "c1"}
                className="tone-box absolute inset-y-0 flex min-w-1.5 items-center justify-center overflow-hidden rounded-md whitespace-nowrap px-1.5 font-mono text-[11px] font-medium transition-[left,width] duration-300"
                style={{ left: `${pct(s)}%`, width: `${Math.max(pct(e) - pct(s), 1.4)}%` }}
              >
                {g.names ? g.names[i] : `${s}–${e}`}
              </div>
            </div>
          ))}
          {!items.length && <div className="py-2 text-center text-xs text-muted-foreground">rỗng</div>}
        </div>
        <div className="mt-2.5 flex justify-between border-t border-border/70 pt-1.5 font-mono text-[10px] text-muted-foreground tabular-nums">
          {ticks.map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

function PointsView({ p }: { p: Any }) {
  const pts: [number, number][] = p.pts;
  const xs = pts.map((v) => v[0]), ys = pts.map((v) => v[1]);
  const minX = Math.min(p.origin ? 0 : Infinity, ...xs);
  const maxX = Math.max(p.origin ? 0 : -Infinity, ...xs);
  const minY = Math.min(p.origin ? 0 : Infinity, ...ys);
  const maxY = Math.max(p.origin ? 0 : -Infinity, ...ys);
  const scale = Math.min(360 / (maxX - minX || 1), 240 / (maxY - minY || 1));
  const pad = 28;
  const X = (v: number) => pad + (v - minX) * scale;
  const Y = (v: number) => pad + (maxY - v) * scale;
  const width = pad * 2 + (maxX - minX) * scale;
  const height = pad * 2 + (maxY - minY) * scale;
  const hl = p.hl ?? {};
  return (
    <div>
      <Label count={pts.length}>{p.label}</Label>
      <svg viewBox={`0 0 ${width} ${height}`} width={width} className="overflow-visible rounded-xl border border-dashed bg-card/60">
        {p.origin && (
          <>
            <line x1={pad / 2} y1={Y(0)} x2={width - pad / 2} y2={Y(0)} className="stroke-border" strokeDasharray="3 3" />
            <line x1={X(0)} y1={pad / 2} x2={X(0)} y2={height - pad / 2} className="stroke-border" strokeDasharray="3 3" />
            <circle cx={X(0)} cy={Y(0)} r={3.5} className="fill-muted-foreground" />
          </>
        )}
        {p.path?.length > 1 && (
          <polyline
            points={p.path.map((i: number) => `${X(pts[i][0])},${Y(pts[i][1])}`).join(" ")}
            className="viz-edge"
            data-tone="cur"
          />
        )}
        {pts.map(([x, y], i) => (
          <g key={i} data-tone={hl[i] ?? "base"} className="tone-node" style={{ transform: `translate(${X(x)}px,${Y(y)}px)` }}>
            <title>{`(${x}, ${y})`}</title>
            <circle r={7} />
          </g>
        ))}
      </svg>
    </div>
  );
}

const many = (one: unknown, list: unknown): Any[] => [...(one ? [one] : []), ...((list as Any[]) ?? [])];

const MIN_AUTO_ZOOM = 0.42;

/**
 * Scales the drawing down to fit its pane, with optional manual zoom override (+/- and Fit controls).
 * During auto-fit, zoom only shrinks during a run so the stage never pulses as structures grow and empty.
 */
export function FitStage({ frame, run }: { frame: Frame; run: unknown }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [autoZoom, setAutoZoom] = useState(1);
  const [manualZoom, setManualZoom] = useState<number | null>(null);
  const zoomRef = useRef(1);

  const fit = useCallback(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return 1;
    const style = getComputedStyle(o);
    const width = o.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const height = o.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const box = i.getBoundingClientRect();
    if (!box.width || !box.height) return 1;
    const cur = manualZoom ?? zoomRef.current;
    return Math.max(MIN_AUTO_ZOOM, Math.min(1, (width * cur) / box.width, (height * cur) / box.height));
  }, [manualZoom]);

  const applyAuto = useCallback((value: number) => {
    zoomRef.current = value;
    setAutoZoom(value);
  }, []);

  useLayoutEffect(() => {
    if (manualZoom !== null) return;
    const next = fit();
    if (next < zoomRef.current) applyAuto(next);
  }, [frame, fit, applyAuto, manualZoom]);

  useLayoutEffect(() => {
    setManualZoom(null);
    applyAuto(1);
  }, [run, applyAuto]);

  useEffect(() => {
    const o = outer.current;
    if (!o) return;
    const seen = { width: o.clientWidth, height: o.clientHeight };
    const observer = new ResizeObserver(() => {
      if (o.clientWidth === seen.width && o.clientHeight === seen.height) return;
      seen.width = o.clientWidth;
      seen.height = o.clientHeight;
      setManualZoom(null);
      zoomRef.current = 1;
      if (inner.current) inner.current.style.zoom = "1";
      applyAuto(fit());
    });
    observer.observe(o);
    return () => observer.disconnect();
  }, [fit, applyAuto]);

  const effectiveZoom = manualZoom ?? autoZoom;
  const nudge = (delta: number) => setManualZoom((z) => Math.max(0.35, Math.min(1.5, Number(((z ?? autoZoom) + delta).toFixed(2)))));
  const resetFit = () => {
    setManualZoom(null);
    zoomRef.current = 1;
    if (inner.current) inner.current.style.zoom = "1";
    applyAuto(fit());
  };

  return (
    <div className="relative flex min-h-[260px] flex-1 flex-col overflow-hidden">
      <div ref={outer} className="stage-bg thin-scroll relative flex-1 overflow-auto p-6">
        <div className="flex min-h-full min-w-full items-center justify-center">
          <div ref={inner} className="w-fit" style={{ zoom: effectiveZoom }}>
            <Stage frame={frame} />
          </div>
        </div>
      </div>

      {/* Floating zoom & fit controls */}
      <div className="pointer-events-auto absolute right-3 bottom-3 z-20 flex items-center gap-0.5 rounded-lg border bg-card/90 p-0.5 text-xs shadow-sm backdrop-blur-md">
        <button
          type="button"
          onClick={() => nudge(-0.15)}
          aria-label="Thu nhỏ"
          className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Minus className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={resetFit}
          title="Tự động vừa khung"
          className="min-w-10 rounded-md px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground tabular-nums transition-colors hover:bg-muted hover:text-foreground"
        >
          {Math.round(effectiveZoom * 100)}%
        </button>
        <button
          type="button"
          onClick={() => nudge(0.15)}
          aria-label="Phóng to"
          className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Plus className="size-3.5" />
        </button>
        {manualZoom !== null && (
          <button
            type="button"
            onClick={resetFit}
            aria-label="Vừa khung"
            title="Vừa khung"
            className="flex size-6 items-center justify-center rounded-md text-[var(--brand)] transition-colors hover:bg-muted"
          >
            <Maximize2 className="size-3" />
          </button>
        )}
      </div>
    </div>
  );
}

export function Stage({ frame }: { frame: Frame }) {
  const side = [
    ...(frame.stacks ?? []).map((s: Any, i: number) => <StackView key={`s${i}`} s={s} />),
    ...(frame.maps ?? []).map((m: Any, i: number) => <MapView key={`m${i}`} m={m} />),
  ];
  return (
    <div className="flex w-fit min-w-max flex-col items-center gap-5">
      {(frame.arrays ?? []).map((a: Any, i: number) => <ArrayView key={i} a={a} />)}
      {many(frame.list, frame.lists).map((L, i) => <ListView key={i} L={L} />)}
      {many(frame.tree, frame.trees).length > 0 && (
        <div className="flex flex-wrap items-start justify-center gap-8">
          {many(frame.tree, frame.trees).map((t, i) => <TreeView key={i} t={t} />)}
        </div>
      )}
      {(frame.nary ?? []).map((t: Any, i: number) => <NaryView key={i} t={t} />)}
      {(frame.graphs ?? []).map((g: Any, i: number) => <GraphView key={i} g={g} />)}
      {(frame.points ?? []).map((p: Any, i: number) => <PointsView key={i} p={p} />)}
      {(frame.intervals ?? []).map((g: Any, i: number) => <IntervalView key={i} g={g} />)}
      {(frame.grids?.length ?? 0) > 0 && (
        <div className="flex flex-wrap items-start justify-center gap-6">
          {frame.grids.map((g: Any, i: number) => <GridView key={i} g={g} />)}
        </div>
      )}
      {side.length > 0 && <div className="flex flex-wrap items-start justify-center gap-4">{side}</div>}
      {(frame.texts ?? []).map((t: Any, i: number) => (
        <div key={i} className="rounded-lg border bg-card/80 px-3 py-1.5 font-mono text-sm">
          <span className="text-muted-foreground">{t.label}: </span>
          <span className="font-medium"><Value v={t.value} /></span>
        </div>
      ))}
    </div>
  );
}
