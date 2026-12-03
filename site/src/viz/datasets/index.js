/* Multi-scale curated datasets (Tiêu chuẩn, Cỡ lớn, Nhỏ gốc, và các trường hợp đặc biệt) for all 384 problems. */
import arrays from "./arrays.js";
import backtracking from "./backtracking.js";
import classics from "./classics.js";
import design from "./design.js";
import dp from "./dp.js";
import graphs from "./graphs.js";
import greedy from "./greedy.js";
import lists from "./lists.js";
import math from "./math.js";
import search from "./search.js";
import strings from "./strings.js";
import trees from "./trees.js";

export const DATASETS = {
  ...arrays,
  ...backtracking,
  ...classics,
  ...design,
  ...dp,
  ...graphs,
  ...greedy,
  ...lists,
  ...math,
  ...search,
  ...strings,
  ...trees,
};

export function applyDatasets(registry) {
  for (const [slug, ds] of Object.entries(DATASETS)) {
    const def = registry[slug];
    if (!def) continue;
    const origInput = def.input;
    const origExpect = def.expect;
    const origPresets = def.presets ?? [];

    def.origInput = origInput;
    def.origExpect = origExpect;
    def.input = ds.standard;
    delete def.expect;

    const presets = [
      { label: "Tiêu chuẩn", input: ds.standard },
      { label: "Cỡ lớn", input: ds.large },
      { label: "Nhỏ (gốc)", input: origInput, expect: origExpect },
    ];
    for (const p of ds.extra ?? []) {
      if (!presets.some((x) => x.label === p.label)) presets.push(p);
    }
    for (const p of origPresets) {
      if (!presets.some((x) => x.label === p.label || x.input.trim() === p.input.trim())) {
        presets.push(p);
      }
    }
    def.presets = presets;
  }
}
