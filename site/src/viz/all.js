/* Loads every visualizer and enriches all 384 problems with multi-scale datasets. Kept behind a dynamic import so first paint stays fast. */
import "./arrays.js";
import "./strings.js";
import "./math.js";
import "./lists.js";
import "./trees.js";
import "./search.js";
import "./design.js";
import "./graphs.js";
import "./backtracking.js";
import "./dp.js";
import "./greedy.js";
import "./classics.js";
import { applyDatasets } from "./datasets/index.js";
import { registry } from "./engine.js";

applyDatasets(registry);

export { has, slugs, registry, parseInput, trace } from "./engine.js";
