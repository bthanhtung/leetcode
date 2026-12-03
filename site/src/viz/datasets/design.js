/* Multi-scale simulation datasets for stack & data-structure design visualizers (32 slugs). */
export default {
  "longest-valid-parentheses": {
    standard: 's = ")()(()(())))(()())((())"',
    large: 's = "))(()(())(()))(()(()())())(()))(((()))())("',
    extra: [
      { label: "Ngoặc lồng sâu hoàn hảo", input: 's = "((((()))))(((())))"' },
    ],
  },

  "simplify-path": {
    standard: 'path = "/home//user/./docs/../projects/leetcode/../../work/./src/../dist/./"',
    large: 'path = "/var/log//nginx/../../etc/./ssl/certs/../private/../../opt/app/v1/./bin/../lib/../../../usr/local//bin/./"',
    extra: [
      { label: "Lên quá thư mục gốc (/)", input: 'path = "/a/b/c/../../../../.././"' },
    ],
  },

  "evaluate-reverse-polish-notation": {
    standard: 'tokens = ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+", "4", "*", "8", "-", "3", "/"]',
    large: 'tokens = ["15", "7", "1", "1", "+", "-", "/", "3", "*", "2", "1", "1", "+", "+", "-", "20", "4", "/", "+", "6", "2", "-", "*", "9", "3", "/", "-", "12", "5", "+", "+", "2", "*", "7", "/"]',
    extra: [
      { label: "Chia số âm làm tròn về 0", input: 'tokens = ["-7", "2", "/", "10", "-3", "/", "+", "5", "*"]' },
    ],
  },

  "min-stack": {
    standard: 'ops = [["push", 5], ["push", 3], ["push", 7], ["getMin"], ["push", 3], ["push", 1], ["getMin"], ["push", 4], ["top"], ["pop"], ["pop"], ["getMin"], ["pop"], ["getMin"], ["push", -2], ["getMin"], ["pop"], ["top"]]',
    large: 'ops = [["push", 12], ["push", 8], ["push", 15], ["getMin"], ["push", 5], ["push", 5], ["push", 9], ["getMin"], ["push", 2], ["push", 6], ["top"], ["getMin"], ["pop"], ["pop"], ["getMin"], ["push", -4], ["push", -4], ["getMin"], ["pop"], ["getMin"], ["pop"], ["getMin"], ["pop"], ["pop"], ["getMin"], ["push", 1], ["push", -10], ["getMin"], ["top"], ["pop"], ["getMin"], ["top"]]',
  },

  "basic-calculator": {
    standard: 's = "12 - (3 + (4 - 15) + 8) - (6 - (2 + 9)) + 20"',
    large: 's = "100 - (25 + (14 - (8 - 3) + 6) - 12) + (30 - (18 - (7 + 4) + 5)) - (9 + (11 - 22))"',
    extra: [
      { label: "Dấu trừ liên tiếp trước ngoặc", input: 's = "-(10 - (5 - (3 - 1))) + (-4 + 7)"' },
    ],
  },

  "implement-stack-using-queues": {
    standard: 'ops = [["push", 10], ["push", 20], ["push", 30], ["top"], ["push", 40], ["push", 50], ["pop"], ["push", 60], ["push", 70], ["top"], ["pop"], ["pop"], ["empty"], ["push", 80], ["top"], ["pop"]]',
    large: 'ops = [["push", 1], ["push", 2], ["push", 3], ["push", 4], ["push", 5], ["top"], ["push", 6], ["push", 7], ["push", 8], ["pop"], ["pop"], ["push", 9], ["push", 10], ["push", 11], ["top"], ["pop"], ["pop"], ["pop"], ["empty"], ["push", 12], ["push", 13], ["top"], ["pop"], ["pop"], ["empty"]]',
  },

  "implement-queue-using-stacks": {
    standard: 'ops = [["push", 10], ["push", 20], ["push", 30], ["push", 40], ["peek"], ["pop"], ["push", 50], ["push", 60], ["pop"], ["pop"], ["pop"], ["peek"], ["push", 70], ["push", 80], ["pop"], ["pop"], ["empty"], ["pop"]]',
    large: 'ops = [["push", 1], ["push", 2], ["push", 3], ["push", 4], ["push", 5], ["peek"], ["pop"], ["pop"], ["push", 6], ["push", 7], ["push", 8], ["pop"], ["pop"], ["pop"], ["peek"], ["push", 9], ["push", 10], ["push", 11], ["push", 12], ["pop"], ["pop"], ["pop"], ["pop"], ["peek"], ["push", 13], ["push", 14], ["pop"], ["pop"], ["pop"], ["empty"], ["pop"], ["empty"]]',
  },

  "decode-string": {
    standard: 's = "2[a3[b2[c]]d]3[x2[yz]]"',
    large: 's = "2[ab3[c2[de]f]g]2[h2[i2[jk]l]m]3[n2[op]]"',
  },

  "next-greater-element-i": {
    standard: "nums1 = [8, 3, 6, 1, 9, 4, 7, 2]\nnums2 = [8, 5, 3, 6, 1, 4, 2, 9, 7, 12, 10, 11, 15, 13, 14, 16]",
    large: "nums1 = [20, 14, 7, 3, 18, 9, 25, 11, 5, 22, 16, 2, 28, 13]\nnums2 = [20, 14, 10, 7, 3, 12, 18, 9, 6, 15, 25, 11, 8, 5, 19, 22, 16, 13, 2, 24, 28, 21, 17, 26, 30, 27, 29, 32, 31, 35]",
  },

  "number-of-atoms": {
    standard: 'formula = "K4(ON(SO3)2)2Fe2(Mg(OH)2(Al2O3)3)2"',
    large: 'formula = "Ca3(PO4)2(Fe(CN)6)3(Cu2(OH)2CO3(H2O)4)2(Na2B4O7(H2O)10)2"',
  },

  "max-chunks-to-make-sorted-ii": {
    standard: "arr = [2, 1, 3, 5, 4, 4, 6, 9, 7, 8, 10, 12, 11, 13, 15, 14, 16, 16]",
    large: "arr = [3, 1, 2, 4, 6, 5, 5, 7, 10, 8, 9, 11, 14, 12, 13, 15, 15, 18, 16, 17, 19, 22, 20, 21, 23, 25, 24, 26, 29, 27, 28, 30, 32, 31, 33, 33]",
    extra: [
      { label: "Mảng giảm dần (gộp còn 1 khúc)", input: "arr = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]" },
    ],
  },

  "car-fleet": {
    standard: "target = 100\nposition = [95, 88, 82, 76, 70, 62, 55, 48, 40, 32, 25, 18, 10, 4]\nspeed = [2, 5, 3, 6, 2, 5, 4, 8, 3, 6, 5, 9, 4, 7]",
    large: "target = 200\nposition = [194, 188, 180, 173, 165, 158, 150, 142, 135, 128, 120, 112, 105, 98, 90, 82, 75, 68, 60, 52, 45, 38, 30, 22, 15, 10, 5, 1]\nspeed = [3, 6, 4, 8, 2, 5, 7, 3, 6, 4, 9, 3, 5, 8, 4, 7, 3, 6, 5, 10, 4, 8, 6, 9, 5, 7, 8, 11]",
  },

  "maximal-rectangle": {
    standard: 'matrix = [["1","0","1","1","0","1","1","0","1","0"],["1","1","1","1","0","1","1","1","1","0"],["1","1","1","1","1","1","1","1","0","1"],["0","1","1","1","1","1","1","1","1","1"],["1","1","1","1","1","1","0","1","1","1"],["1","0","1","1","1","1","1","1","1","0"],["1","1","1","0","1","1","1","1","1","1"],["0","1","1","1","1","1","1","1","1","1"],["1","1","1","1","1","1","1","0","1","1"],["1","1","0","1","1","1","1","1","1","0"],["0","1","1","1","1","1","1","1","1","1"],["1","1","1","1","0","1","1","1","0","1"]]',
    large: 'matrix = [["1","0","1","1","0","1","1","1","0","1","1","0","1","1"],["1","1","1","1","1","1","1","1","0","1","1","1","1","0"],["1","1","1","1","1","1","1","0","1","1","1","1","1","1"],["0","1","1","1","1","1","1","1","1","1","1","1","1","1"],["1","1","1","1","1","1","1","1","1","1","0","1","1","1"],["1","0","1","1","1","1","1","1","1","1","1","1","1","0"],["1","1","1","1","1","1","1","1","1","0","1","1","1","1"],["0","1","1","1","1","1","1","1","1","1","1","1","1","1"],["1","1","1","1","1","1","1","1","1","1","1","0","1","1"],["1","1","0","1","1","1","1","1","1","1","1","1","1","0"],["0","1","1","1","1","1","1","1","1","1","1","1","1","1"],["1","1","1","1","0","1","1","1","1","1","1","1","0","1"],["1","1","1","1","1","1","1","1","1","1","1","1","1","1"],["0","1","1","1","1","1","1","1","1","1","1","1","1","0"],["1","1","1","0","1","1","1","1","1","1","1","1","1","1"],["1","1","1","1","1","1","0","1","1","1","1","1","1","1"],["0","1","1","1","1","1","1","1","1","1","1","0","1","1"],["1","0","1","1","1","1","1","1","1","1","1","1","1","0"]]',
  },

  "create-maximum-number": {
    standard: "nums1 = [3, 4, 6, 5, 9, 1, 7, 2, 8, 4, 6, 3, 9, 5]\nnums2 = [9, 1, 2, 5, 8, 3, 7, 6, 4, 9, 2, 8, 5, 1]\nk = 14",
    large: "nums1 = [6, 7, 2, 9, 1, 5, 8, 3, 4, 9, 6, 2, 7, 5, 8, 1, 9, 3, 6, 4, 7, 8, 2, 9, 5, 3]\nnums2 = [4, 9, 5, 2, 8, 6, 1, 7, 9, 3, 5, 8, 4, 6, 2, 9, 7, 1, 8, 5, 3, 9, 6, 4, 7, 2]\nk = 26",
  },

  "lru-cache": {
    standard: 'capacity = 4\nops = [["put", 1, 10], ["put", 2, 20], ["put", 3, 30], ["put", 4, 40], ["get", 2], ["put", 5, 50], ["get", 1], ["get", 3], ["put", 6, 60], ["put", 2, 25], ["get", 4], ["put", 7, 70], ["get", 5], ["get", 6], ["put", 8, 80], ["get", 3], ["get", 2], ["get", 8]]',
    large: 'capacity = 6\nops = [["put", 1, 10], ["put", 2, 20], ["put", 3, 30], ["put", 4, 40], ["put", 5, 50], ["put", 6, 60], ["get", 1], ["get", 3], ["put", 7, 70], ["get", 2], ["put", 8, 80], ["put", 4, 44], ["get", 5], ["put", 9, 90], ["get", 6], ["get", 1], ["put", 10, 100], ["get", 7], ["put", 11, 110], ["get", 3], ["put", 12, 120], ["put", 8, 88], ["get", 4], ["get", 9], ["put", 13, 130], ["get", 10], ["put", 14, 140], ["get", 11], ["get", 12], ["put", 15, 150], ["get", 13], ["get", 15]]',
  },

  "lfu-cache": {
    standard: 'capacity = 4\nops = [["put", 1, 10], ["put", 2, 20], ["put", 3, 30], ["put", 4, 40], ["get", 1], ["get", 1], ["get", 2], ["get", 3], ["put", 5, 50], ["get", 4], ["get", 5], ["get", 5], ["put", 6, 60], ["get", 2], ["get", 3], ["put", 7, 70], ["get", 6], ["put", 1, 11], ["get", 5], ["get", 7]]',
    large: 'capacity = 6\nops = [["put", 1, 10], ["put", 2, 20], ["put", 3, 30], ["put", 4, 40], ["put", 5, 50], ["put", 6, 60], ["get", 1], ["get", 1], ["get", 2], ["get", 3], ["get", 4], ["get", 5], ["put", 7, 70], ["get", 6], ["get", 7], ["get", 7], ["get", 2], ["put", 8, 80], ["get", 3], ["get", 8], ["put", 9, 90], ["get", 4], ["get", 5], ["put", 10, 100], ["get", 9], ["get", 10], ["get", 10], ["put", 11, 110], ["get", 8], ["put", 1, 101], ["get", 7], ["get", 11], ["put", 12, 120], ["get", 12]]',
  },

  "implement-trie-prefix-tree": {
    standard: 'ops = [["insert", "apple"], ["insert", "app"], ["insert", "apply"], ["insert", "apt"], ["insert", "bat"], ["insert", "batch"], ["insert", "bath"], ["insert", "cat"], ["insert", "card"], ["search", "app"], ["search", "appl"], ["startsWith", "appl"], ["search", "batch"], ["startsWith", "ba"], ["search", "car"], ["startsWith", "car"]]',
    large: 'ops = [["insert", "algo"], ["insert", "algorithm"], ["insert", "align"], ["insert", "all"], ["insert", "allow"], ["insert", "binary"], ["insert", "bind"], ["insert", "bit"], ["insert", "byte"], ["insert", "cache"], ["insert", "call"], ["insert", "code"], ["insert", "coder"], ["insert", "compile"], ["search", "algo"], ["search", "alg"], ["startsWith", "alg"], ["search", "binary"], ["startsWith", "bi"], ["search", "by"], ["startsWith", "by"], ["search", "cache"], ["search", "cod"], ["startsWith", "cod"], ["search", "coder"], ["search", "compiler"], ["startsWith", "comp"], ["search", "allow"]]',
  },

  "design-add-and-search-words-data-structure": {
    standard: 'ops = [["addWord", "bad"], ["addWord", "dad"], ["addWord", "mad"], ["addWord", "pad"], ["addWord", "bat"], ["addWord", "cat"], ["addWord", "car"], ["addWord", "bar"], ["search", "pad"], ["search", "bag"], ["search", ".ad"], ["search", "b.."], ["search", ".a."], ["search", "c.r"], ["search", "..t"], ["search", "...x"]]',
    large: 'ops = [["addWord", "code"], ["addWord", "node"], ["addWord", "mode"], ["addWord", "core"], ["addWord", "more"], ["addWord", "move"], ["addWord", "make"], ["addWord", "take"], ["addWord", "tape"], ["addWord", "type"], ["addWord", "tree"], ["addWord", "trie"], ["search", "code"], ["search", "c.de"], ["search", ".ode"], ["search", "m..e"], ["search", "t..e"], ["search", "tr.e"], ["search", "..pe"], ["search", "c..e"], ["search", "...."], ["search", "t.ke"], ["search", "z..."], ["search", ".o.e"]]',
  },

  "word-search-ii": {
    standard: 'board = [["o","a","a","n","t"],["e","t","a","e","r"],["i","h","k","r","e"],["i","f","l","v","e"],["s","t","a","r","s"]]\nwords = ["oath", "pea", "eat", "rain", "tree", "star", "stars", "hare", "flee", "neat"]',
    large: 'board = [["c","o","d","e","r","s","t"],["a","l","g","o","a","t","r"],["t","r","i","e","n","a","e"],["s","t","a","r","d","r","e"],["h","e","a","p","s","i","n"],["b","i","n","a","r","y","g"]]\nwords = ["code", "coder", "coders", "algo", "cat", "cats", "trie", "star", "stars", "heap", "heaps", "binary", "tree", "ring", "rain", "dart", "neat", "node"]',
  },

  "palindrome-pairs": {
    standard: 'words = ["abcd", "dcba", "lls", "s", "sssll", "bat", "tab", "cat", "a", "", "aba", "ba"]',
    large: 'words = ["abcd", "dcba", "lls", "s", "sssll", "bat", "tab", "cat", "tac", "a", "", "aba", "ba", "ab", "race", "car", "ecar", "level", "eve", "el"]',
  },

  "prefix-and-suffix-search": {
    standard: 'words = ["apple", "ape", "application", "aptitude", "banana", "bandana", "cherry", "cheery", "maple", "sample"]\nops = [["ap", "e"], ["ap", "on"], ["a", "e"], ["ban", "na"], ["ch", "ry"], ["ma", "le"], ["sa", "le"], ["ap", "de"], ["ap", "ple"], ["zz", "a"]]',
    large: 'words = ["apple", "ape", "application", "aptitude", "banana", "bandana", "cherry", "cheery", "maple", "sample", "simple", "example", "orange", "arrange", "strange", "bridge", "ridge", "knowledge"]\nops = [["ap", "e"], ["ap", "on"], ["a", "e"], ["ban", "na"], ["ch", "ry"], ["ma", "le"], ["sa", "le"], ["si", "le"], ["ex", "le"], ["or", "ge"], ["ar", "ge"], ["str", "ge"], ["br", "ge"], ["ri", "ge"], ["kn", "ge"], ["", "e"], ["ap", "x"], ["s", "ple"]]',
  },

  "stream-of-characters": {
    standard: 'words = ["cd", "f", "kl", "ing", "ring", "ab", "cab", "xyz"]\nstream = "abcdefklmringxabzcabwxyz"',
    large: 'words = ["cd", "f", "kl", "ing", "ring", "ab", "cab", "xyz", "code", "node", "ed", "er"]\nstream = "abcdefklmringxabzcabwxyzqcodernodedringabced"',
  },

  "find-median-from-data-stream": {
    standard: 'ops = [["addNum", 12], ["addNum", 4], ["findMedian"], ["addNum", 9], ["findMedian"], ["addNum", 1], ["addNum", 15], ["findMedian"], ["addNum", 7], ["addNum", 7], ["findMedian"], ["addNum", -3], ["addNum", 20], ["findMedian"], ["addNum", 10], ["addNum", 6], ["addNum", 18], ["findMedian"]]',
    large: 'ops = [["addNum", 25], ["addNum", 10], ["findMedian"], ["addNum", 18], ["addNum", 3], ["findMedian"], ["addNum", 42], ["addNum", 15], ["addNum", 7], ["findMedian"], ["addNum", 31], ["addNum", -5], ["findMedian"], ["addNum", 18], ["addNum", 22], ["addNum", 9], ["findMedian"], ["addNum", 50], ["addNum", 1], ["findMedian"], ["addNum", 14], ["addNum", 27], ["addNum", 36], ["findMedian"], ["addNum", 12], ["addNum", 19], ["findMedian"], ["addNum", 0], ["addNum", 45], ["addNum", 16], ["addNum", 21], ["findMedian"]]',
  },

  "range-sum-query-immutable": {
    standard: "nums = [-2, 5, 3, -4, 7, -1, 6, -3, 8, 2, -5, 4, 9, -6]\nops = [[0, 3], [2, 7], [4, 10], [0, 13], [6, 12], [1, 5], [8, 13], [3, 9]]",
    large: "nums = [4, -2, 7, -5, 3, 8, -1, 6, -4, 9, -3, 5, 2, -8, 10, -6, 1, 7, -2, 4, -5, 8, 3, -7, 6, -1]\nops = [[0, 4], [3, 9], [5, 14], [0, 25], [10, 20], [12, 24], [2, 18], [7, 15], [16, 25], [1, 11], [6, 19], [14, 22], [0, 12], [8, 23]]",
  },

  "data-stream-as-disjoint-intervals": {
    standard: 'ops = [["addNum", 1], ["addNum", 3], ["addNum", 7], ["addNum", 2], ["getIntervals"], ["addNum", 6], ["addNum", 10], ["addNum", 12], ["addNum", 11], ["getIntervals"], ["addNum", 8], ["addNum", 9], ["addNum", 5], ["addNum", 4], ["getIntervals"], ["addNum", 7], ["addNum", 15], ["addNum", 14], ["addNum", 13], ["getIntervals"]]',
    large: 'ops = [["addNum", 2], ["addNum", 6], ["addNum", 10], ["addNum", 15], ["addNum", 20], ["getIntervals"], ["addNum", 3], ["addNum", 5], ["addNum", 4], ["getIntervals"], ["addNum", 11], ["addNum", 13], ["addNum", 12], ["addNum", 14], ["getIntervals"], ["addNum", 8], ["addNum", 7], ["addNum", 9], ["getIntervals"], ["addNum", 18], ["addNum", 16], ["addNum", 19], ["addNum", 17], ["getIntervals"], ["addNum", 1], ["addNum", 0], ["addNum", 22], ["addNum", 24], ["addNum", 23], ["addNum", 21], ["addNum", 10], ["addNum", 25], ["addNum", 26], ["getIntervals"]]',
  },

  "insert-delete-getrandom-o1-duplicates-allowed": {
    standard: 'ops = [["insert", 10], ["insert", 20], ["insert", 10], ["insert", 30], ["insert", 20], ["insert", 40], ["contains", 20], ["remove", 10], ["contains", 10], ["remove", 20], ["insert", 50], ["remove", 10], ["contains", 10], ["remove", 99], ["insert", 30], ["remove", 30], ["contains", 30], ["remove", 40]]',
    large: 'ops = [["insert", 1], ["insert", 2], ["insert", 1], ["insert", 3], ["insert", 2], ["insert", 4], ["insert", 5], ["insert", 3], ["contains", 2], ["remove", 1], ["remove", 2], ["insert", 6], ["insert", 1], ["remove", 3], ["contains", 3], ["remove", 4], ["insert", 7], ["insert", 7], ["remove", 1], ["remove", 1], ["contains", 1], ["remove", 99], ["insert", 8], ["remove", 5], ["remove", 2], ["contains", 2], ["insert", 9], ["remove", 7], ["contains", 7], ["remove", 6], ["remove", 8], ["contains", 9]]',
  },

  "all-oone-data-structure": {
    standard: 'ops = [["inc", "alpha"], ["inc", "beta"], ["inc", "alpha"], ["inc", "gamma"], ["inc", "alpha"], ["getMaxKey"], ["getMinKey"], ["inc", "beta"], ["inc", "delta"], ["dec", "alpha"], ["dec", "alpha"], ["getMaxKey"], ["getMinKey"], ["dec", "delta"], ["getMinKey"], ["inc", "gamma"], ["inc", "gamma"], ["getMaxKey"], ["dec", "beta"], ["getMinKey"]]',
    large: 'ops = [["inc", "a"], ["inc", "b"], ["inc", "c"], ["inc", "a"], ["inc", "a"], ["inc", "b"], ["getMaxKey"], ["getMinKey"], ["inc", "d"], ["inc", "e"], ["inc", "c"], ["inc", "c"], ["inc", "c"], ["getMaxKey"], ["getMinKey"], ["dec", "d"], ["dec", "e"], ["getMinKey"], ["dec", "a"], ["dec", "a"], ["getMaxKey"], ["getMinKey"], ["inc", "f"], ["inc", "b"], ["inc", "b"], ["inc", "b"], ["getMaxKey"], ["dec", "c"], ["dec", "c"], ["dec", "c"], ["getMaxKey"], ["getMinKey"], ["dec", "f"], ["getMinKey"]]',
  },

  "kth-largest-element-in-a-stream": {
    standard: "k = 4\nnums = [12, 5, 18, 7, 22, 9, 15, 3]\nops = [10, 20, 14, 25, 8, 19, 30, 16, 21, 28, 11, 24, 35, 22, 27, 40]",
    large: "k = 6\nnums = [14, 28, 9, 35, 21, 42, 17, 6, 31, 25, 11, 38]\nops = [20, 33, 15, 40, 27, 45, 19, 36, 50, 29, 41, 12, 48, 37, 55, 44, 30, 52, 60, 46, 39, 58, 62, 49, 65, 53, 70, 61, 68, 75]",
  },

  "design-hashset": {
    standard: 'ops = [["add", 1], ["add", 6], ["add", 11], ["add", 2], ["add", 7], ["add", 15], ["contains", 6], ["contains", 16], ["add", 16], ["add", 12], ["add", 20], ["remove", 6], ["contains", 6], ["contains", 11], ["add", 3], ["add", 8], ["remove", 15], ["contains", 15], ["add", 21], ["contains", 21]]',
    large: 'ops = [["add", 0], ["add", 5], ["add", 10], ["add", 1], ["add", 6], ["add", 11], ["add", 2], ["add", 7], ["add", 12], ["add", 3], ["add", 8], ["add", 4], ["add", 9], ["contains", 6], ["contains", 14], ["remove", 5], ["contains", 5], ["add", 15], ["add", 16], ["add", 17], ["add", 18], ["add", 19], ["remove", 11], ["remove", 7], ["contains", 11], ["contains", 16], ["add", 20], ["add", 21], ["remove", 0], ["contains", 0], ["remove", 19], ["contains", 19], ["add", 24], ["contains", 24]]',
  },

  "design-hashmap": {
    standard: 'ops = [["put", 1, 10], ["put", 6, 60], ["put", 11, 110], ["put", 2, 20], ["put", 7, 70], ["get", 6], ["get", 16], ["put", 6, 66], ["get", 6], ["put", 15, 150], ["put", 20, 200], ["remove", 11], ["get", 11], ["put", 3, 30], ["put", 8, 80], ["remove", 2], ["get", 2], ["put", 16, 160], ["get", 16], ["get", 20]]',
    large: 'ops = [["put", 0, 100], ["put", 5, 50], ["put", 10, 10], ["put", 1, 11], ["put", 6, 66], ["put", 11, 111], ["put", 2, 22], ["put", 7, 77], ["put", 3, 33], ["put", 8, 88], ["put", 4, 44], ["put", 9, 99], ["get", 6], ["get", 12], ["put", 6, 600], ["get", 6], ["remove", 5], ["get", 5], ["put", 15, 150], ["put", 16, 160], ["put", 17, 170], ["put", 18, 180], ["put", 19, 190], ["remove", 11], ["remove", 7], ["get", 11], ["get", 16], ["put", 20, 200], ["put", 21, 210], ["remove", 0], ["get", 0], ["put", 19, 999], ["get", 19], ["get", 21]]',
  },

  "range-module": {
    standard: 'ops = [["addRange", 2, 8], ["addRange", 12, 18], ["addRange", 20, 24], ["queryRange", 4, 7], ["addRange", 7, 13], ["queryRange", 3, 17], ["removeRange", 5, 10], ["queryRange", 4, 6], ["queryRange", 10, 15], ["addRange", 17, 21], ["queryRange", 11, 23], ["removeRange", 14, 16], ["queryRange", 13, 15], ["queryRange", 16, 22], ["addRange", 9, 15], ["queryRange", 10, 22], ["removeRange", 1, 4], ["queryRange", 4, 5]]',
    large: 'ops = [["addRange", 1, 5], ["addRange", 8, 12], ["addRange", 15, 19], ["addRange", 21, 25], ["queryRange", 2, 4], ["addRange", 4, 9], ["queryRange", 1, 12], ["removeRange", 6, 8], ["queryRange", 5, 7], ["queryRange", 8, 11], ["addRange", 11, 16], ["queryRange", 9, 18], ["removeRange", 13, 15], ["queryRange", 12, 14], ["addRange", 18, 22], ["queryRange", 15, 24], ["removeRange", 20, 23], ["queryRange", 19, 21], ["queryRange", 23, 25], ["addRange", 7, 14], ["queryRange", 8, 19], ["removeRange", 2, 4], ["queryRange", 1, 3], ["queryRange", 4, 6], ["addRange", 3, 8], ["queryRange", 3, 18], ["removeRange", 10, 12], ["queryRange", 9, 11], ["addRange", 11, 21], ["queryRange", 12, 20], ["removeRange", 17, 19], ["queryRange", 15, 17]]',
  },

  "time-based-key-value-store": {
    standard: 'ops = [["set", "cfg", "v1", 2], ["set", "cfg", "v2", 5], ["set", "cfg", "v3", 9], ["set", "cfg", "v4", 14], ["set", "cfg", "v5", 20], ["set", "cfg", "v6", 27], ["get", "cfg", 1], ["get", "cfg", 5], ["get", "cfg", 12], ["get", "cfg", 25], ["set", "user", "init", 3], ["set", "user", "active", 10], ["set", "user", "paused", 18], ["set", "user", "resumed", 24], ["get", "user", 15], ["get", "user", 24], ["set", "cfg", "v7", 35], ["get", "cfg", 40]]',
    large: 'ops = [["set", "cfg", "v1", 2], ["set", "cfg", "v2", 5], ["set", "cfg", "v3", 9], ["set", "cfg", "v4", 14], ["set", "cfg", "v5", 20], ["set", "cfg", "v6", 27], ["set", "cfg", "v7", 33], ["set", "cfg", "v8", 41], ["set", "cfg", "v9", 50], ["set", "cfg", "v10", 62], ["set", "cfg", "v11", 75], ["set", "cfg", "v12", 88], ["get", "cfg", 1], ["get", "cfg", 10], ["get", "cfg", 27], ["get", "cfg", 45], ["get", "cfg", 70], ["get", "cfg", 95], ["set", "node", "boot", 4], ["set", "node", "sync", 12], ["set", "node", "ready", 22], ["set", "node", "busy", 31], ["set", "node", "drain", 48], ["set", "node", "idle", 60], ["set", "node", "ready2", 79], ["set", "node", "live", 92], ["get", "node", 3], ["get", "node", 18], ["get", "node", 31], ["get", "node", 55], ["get", "node", 80], ["get", "node", 100]]',
  },
};
