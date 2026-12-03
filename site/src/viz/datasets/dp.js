/* Rich multi-scale simulation datasets for DP visualizers (dp.js). */

export default {
  "regular-expression-matching": {
    standard: 's = "aaabbccd"\np = "a*ab*.c*d"',
    large: 's = "aaabbbccddde"\np = "a*ab*c*c.d*e"',
    extra: [
      { label: "Không khớp", input: 's = "aaabbccde"\np = "a*ab*.c*f"' },
    ],
  },

  "wildcard-matching": {
    standard: 's = "abcedfgbc"\np = "*b?e*g?c"',
    large: 's = "abxcdyefgzhijk"\np = "*b?c*e?g*i?k"',
    extra: [
      { label: "Không khớp", input: 's = "abcedfgbd"\np = "*b?e*g?c"' },
    ],
  },

  "unique-paths-ii": {
    standard:
      "obstacleGrid = [[0, 0, 0, 0, 0, 1, 0, 0], [0, 1, 0, 0, 0, 0, 0, 0], [0, 0, 0, 1, 0, 1, 0, 0], [0, 0, 1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 0, 1, 0], [0, 1, 0, 0, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0]]",
    large:
      "obstacleGrid = [[0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0], [0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0], [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0], [1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0], [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]]",
    extra: [
      {
        label: "Bị chặn hoàn toàn",
        input:
          "obstacleGrid = [[0, 0, 0, 0, 0, 1], [0, 0, 0, 0, 1, 0], [0, 0, 0, 1, 0, 0], [0, 0, 1, 0, 0, 0], [0, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]",
      },
    ],
  },

  "minimum-path-sum": {
    standard:
      "grid = [[1, 3, 5, 2, 8, 4, 2, 6], [4, 2, 1, 7, 3, 2, 5, 1], [6, 1, 8, 2, 1, 4, 3, 2], [2, 5, 3, 1, 6, 2, 1, 4], [7, 2, 4, 5, 2, 1, 6, 3], [3, 6, 1, 2, 4, 3, 2, 5], [5, 1, 2, 6, 1, 5, 1, 2]]",
    large:
      "grid = [[2, 4, 1, 6, 3, 8, 2, 5, 4, 1, 7, 3], [5, 1, 7, 2, 4, 1, 6, 3, 2, 8, 2, 4], [3, 6, 2, 5, 1, 7, 4, 2, 6, 3, 1, 5], [8, 2, 4, 1, 6, 2, 3, 7, 1, 4, 5, 2], [1, 5, 3, 7, 2, 4, 8, 1, 5, 2, 6, 3], [4, 7, 1, 3, 5, 2, 1, 6, 4, 3, 2, 7], [6, 2, 5, 4, 1, 8, 3, 2, 7, 1, 4, 2], [2, 8, 3, 1, 7, 2, 5, 4, 2, 6, 3, 1], [7, 1, 6, 2, 4, 3, 2, 8, 1, 5, 2, 4], [3, 4, 2, 8, 1, 5, 6, 1, 3, 2, 7, 2], [5, 2, 7, 3, 6, 1, 4, 2, 5, 1, 3, 1]]",
  },

  "dungeon-game": {
    standard:
      "dungeon = [[-3, -5, 4, -2, -6, 3, -1], [-4, -8, -1, 5, -3, -4, 2], [6, -7, -2, -9, 4, -2, -5], [-2, 8, -4, -3, -5, 7, -3], [-6, -3, 10, -8, -2, -4, 1], [3, -5, -2, 6, -7, -1, -4], [-4, 2, -6, -3, 5, -2, -6]]",
    large:
      "dungeon = [[-2, -4, 3, -5, -1, 4, -6, -2, 5, -3, -1], [-5, -7, -2, 6, -3, -4, 2, -5, -1, 4, -3], [4, -6, -3, -8, 5, -2, -4, 3, -6, -2, 2], [-3, 7, -5, -2, -6, 8, -3, -4, 2, -5, -4], [-6, -2, 9, -7, -3, -5, 6, -2, -3, 7, -2], [2, -4, -3, 5, -8, -1, -4, 6, -5, -1, -3], [-5, 3, -7, -2, 6, -4, -2, -6, 4, -3, 1], [-1, -6, 4, -5, -2, 7, -5, -1, -4, 6, -2], [5, -3, -2, 8, -6, -3, 2, -7, 3, -2, -5], [-4, 2, -8, -1, 4, -5, -3, 5, -2, 4, -3], [-3, -5, 3, -4, -2, 6, -4, -2, 5, -3, -7]]",
    extra: [
      {
        label: "Hầm ngục khắc nghiệt",
        input:
          "dungeon = [[-5, -8, -4, -6, -3], [-7, -9, -5, -4, -8], [-4, -6, 20, -9, -5], [-8, -5, -7, -6, -4], [-3, -7, -4, -8, -10]]",
      },
    ],
  },

  "scramble-string": {
    standard: 's1 = "algorithm"\ns2 = "rgoilhtma"',
    large: 's1 = "programming"\ns2 = "gnimrgaropm"',
    extra: [
      { label: "Không thể tráo", input: 's1 = "abcdefg"\ns2 = "bdacgfe"' },
    ],
  },

  "interleaving-string": {
    standard: 's1 = "aabccda"\ns2 = "dbbcabd"\ns3 = "aadbbcbcacdabd"',
    large: 's1 = "aabccdaebfc"\ns2 = "dbbcabdfeca"\ns3 = "aadbbcbcacdabdebfefcca"',
    extra: [
      {
        label: "Không đan được",
        input: 's1 = "aabccda"\ns2 = "dbbcabd"\ns3 = "aadbbbacccddab"',
      },
    ],
  },

  "distinct-subsequences": {
    standard: 's = "rabbbitrabb"\nt = "rabbit"',
    large: 's = "babgbagbabgbagba"\nt = "bagbagba"',
  },

  triangle: {
    standard:
      "triangle = [[4], [7, 3], [6, 5, 8], [2, 9, 4, 7], [8, 3, 6, 2, 5], [5, 7, 1, 9, 4, 6], [9, 4, 8, 3, 7, 2, 5], [3, 6, 2, 5, 8, 1, 9, 4], [7, 2, 5, 8, 1, 6, 3, 7, 2]]",
    large:
      "triangle = [[3], [6, 4], [5, 2, 8], [7, 4, 9, 3], [2, 8, 5, 1, 6], [9, 3, 7, 6, 2, 4], [4, 6, 2, 8, 5, 9, 1], [8, 1, 5, 3, 7, 2, 6, 4], [3, 9, 4, 6, 1, 8, 3, 5, 7], [6, 2, 8, 4, 9, 3, 7, 1, 4, 5], [5, 7, 3, 9, 2, 6, 4, 8, 2, 3, 6], [2, 4, 6, 1, 8, 5, 3, 7, 9, 4, 1, 8], [7, 5, 2, 8, 3, 9, 1, 4, 6, 2, 7, 3, 5], [4, 8, 1, 6, 5, 2, 7, 9, 3, 8, 4, 6, 2, 1], [9, 3, 7, 2, 4, 6, 8, 1, 5, 3, 7, 2, 9, 4, 6], [6, 1, 5, 7, 9, 3, 2, 6, 4, 8, 1, 5, 3, 7, 2, 4]]",
  },

  "best-time-to-buy-and-sell-stock-iii": {
    standard:
      "prices = [6, 4, 9, 2, 7, 5, 11, 3, 8, 1, 6, 12, 4, 9, 3, 14, 7, 10]",
    large:
      "prices = [8, 5, 11, 3, 9, 6, 14, 4, 10, 2, 7, 15, 5, 11, 3, 16, 8, 12, 4, 9, 1, 13, 6, 11, 5, 18, 9, 14, 7, 12, 3, 15, 6, 11]",
    extra: [
      {
        label: "Giá giảm liên tục",
        input: "prices = [20, 18, 17, 15, 13, 11, 9, 8, 6, 4, 3, 1]",
      },
    ],
  },

  "best-time-to-buy-and-sell-stock-iv": {
    standard:
      "k = 4\nprices = [5, 2, 8, 3, 10, 4, 7, 1, 9, 6, 12, 3, 8, 2, 11, 5, 13, 7]",
    large:
      "k = 6\nprices = [7, 3, 9, 2, 11, 5, 8, 1, 10, 4, 14, 6, 9, 2, 12, 5, 15, 7, 11, 3, 13, 6, 9, 2, 16, 8, 12, 4, 14, 7, 10, 3, 15, 9]",
  },

  "best-time-to-buy-and-sell-stock-with-cooldown": {
    standard:
      "prices = [4, 7, 2, 8, 9, 1, 5, 11, 3, 6, 10, 2, 8, 12, 4, 9, 3, 11]",
    large:
      "prices = [3, 8, 2, 7, 10, 1, 6, 12, 4, 9, 11, 2, 7, 13, 5, 8, 3, 10, 14, 4, 9, 2, 8, 12, 5, 11, 3, 7, 15, 6, 10, 4, 9, 13]",
  },

  "palindrome-partitioning-ii": {
    standard: 's = "abacdcabaeffebab"',
    large: 's = "abacdcabaeffebabxyzyxmnnmpqrstsrqp"',
    extra: [
      { label: "Đã đối xứng sẵn", input: 's = "abcdcbaabcdcba"' },
    ],
  },

  "word-break": {
    standard:
      's = "catsandogcatleetcodecats"\nwordDict = ["cat", "cats", "and", "sand", "dog", "og", "leet", "code", "cod"]',
    large:
      's = "applepenapplecatsandogleetcodepenapple"\nwordDict = ["apple", "pen", "cat", "cats", "and", "sand", "og", "leet", "code", "app", "le"]',
    extra: [
      {
        label: "Không tách được",
        input:
          's = "catsandogcatleetcodx"\nwordDict = ["cat", "cats", "and", "sand", "dog", "og", "leet", "code"]',
      },
    ],
  },

  "maximum-product-subarray": {
    standard:
      "nums = [2, -3, 4, -2, 0, 3, -1, -2, 5, -2, 3, 0, -4, -2, 3, -1, 2, -3]",
    large:
      "nums = [2, -3, 4, -2, 0, 3, -1, -2, 5, -2, 3, 0, -4, -2, 3, -1, 2, -3, 4, 0, -2, 5, -3, 2, -1, 4, -2, 0, 3, -2, -3, 2, -1, 5]",
    extra: [
      {
        label: "Toàn số âm xen số 0",
        input: "nums = [-2, 0, -3, 0, -1, -4, 0, -5, 0, -2, -3, -1, 0, -6]",
      },
    ],
  },

  "house-robber-ii": {
    standard: "nums = [12, 5, 9, 14, 3, 8, 11, 4, 15, 6, 7, 13, 2, 10, 8, 14]",
    large:
      "nums = [14, 6, 11, 15, 4, 9, 13, 5, 16, 7, 8, 14, 3, 12, 9, 15, 5, 11, 13, 6, 10, 17, 4, 8, 12, 7, 14, 5, 9, 16]",
  },

  "perfect-squares": {
    standard: "n = 28",
    large: "n = 60",
  },

  "burst-balloons": {
    standard: "nums = [3, 1, 5, 8, 2, 6, 4, 7]",
    large: "nums = [3, 1, 5, 8, 2, 6, 4, 7, 3, 9, 2, 5]",
  },

  "frog-jump": {
    standard:
      "stones = [0, 1, 3, 5, 6, 8, 12, 17, 21, 26, 30, 35, 41, 46, 52, 59]",
    large:
      "stones = [0, 1, 2, 3, 5, 6, 8, 10, 13, 16, 18, 21, 25, 29, 32, 36, 41, 45, 50, 56, 61, 67, 74, 80, 87, 95, 102, 110]",
    extra: [
      {
        label: "Khoảng cách quá xa",
        input: "stones = [0, 1, 3, 5, 6, 8, 12, 17, 22, 28, 36, 48]",
      },
    ],
  },

  "target-sum": {
    standard:
      "nums = [2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2]\ntarget = 5",
    large:
      "nums = [1, 2, 1, 3, 2, 1, 2, 3, 1, 2, 1, 4, 2, 1, 3, 2, 1, 2, 1, 3, 2, 1, 2, 1, 3, 2]\ntarget = 7",
    extra: [
      {
        label: "Không thể đạt tổng",
        input: "nums = [2, 4, 2, 6, 2, 4, 2, 4]\ntarget = 5",
      },
    ],
  },

  "freedom-trail": {
    standard: 'ring = "goddingabcracing"\nkey = "gdracinggodcagdr"',
    large:
      'ring = "goddingabcracingtechcode"\nkey = "gdracingtechcodegdingabcrace"',
  },

  "longest-palindromic-subsequence": {
    standard: 's = "abacbdcabd"',
    large: 's = "abacbdcabdecfb"',
  },

  "coin-change-ii": {
    standard: "amount = 18\ncoins = [1, 2, 5, 7, 10]",
    large: "amount = 30\ncoins = [1, 2, 5, 7, 10, 12, 15]",
    extra: [
      { label: "Không thể đổi", input: "amount = 15\ncoins = [2, 4, 6, 8]" },
    ],
  },

  "remove-boxes": {
    standard: "boxes = [1, 3, 2, 2, 3, 4, 3, 1, 2, 3, 1, 4]",
    large: "boxes = [1, 3, 2, 2, 2, 3, 4, 3, 1, 2, 2, 4, 3, 1, 5, 3, 2, 1]",
  },

  "k-inverse-pairs-array": {
    standard: "n = 8\nk = 8",
    large: "n = 12\nk = 12",
  },

  "min-cost-climbing-stairs": {
    standard:
      "cost = [10, 15, 20, 8, 25, 12, 5, 18, 9, 22, 14, 7, 19, 11, 6, 24, 13, 16]",
    large:
      "cost = [10, 15, 20, 8, 25, 12, 5, 18, 9, 22, 14, 7, 19, 11, 6, 24, 13, 16, 8, 21, 12, 9, 17, 6, 23, 15, 10, 18, 7, 14, 11, 20, 9, 13]",
  },

  "super-egg-drop": {
    standard: "k = 4\nn = 250",
    large: "k = 6\nn = 2000",
    extra: [{ label: "Chỉ có 1 quả trứng", input: "k = 1\nn = 18" }],
  },

  "number-of-submatrices-that-sum-to-target": {
    standard:
      "matrix = [[1, -1, 0, 2, -1, 1, 0, -1], [0, 2, -1, 1, 0, -2, 1, 1], [-1, 1, 2, -2, 1, 0, -1, 2], [2, 0, -1, 1, -1, 2, 0, -1], [1, -2, 1, 0, 2, -1, 1, 0], [-1, 1, 0, -1, 1, 1, -2, 1], [0, -1, 2, 1, -2, 0, 1, -1]]\ntarget = 2",
    large:
      "matrix = [[1, -1, 0, 2, -1, 1, 0, -1, 2, -1, 1, 0], [0, 2, -1, 1, 0, -2, 1, 1, -1, 2, 0, -1], [-1, 1, 2, -2, 1, 0, -1, 2, 1, -1, 2, 0], [2, 0, -1, 1, -1, 2, 0, -1, 0, 1, -2, 1], [1, -2, 1, 0, 2, -1, 1, 0, -1, 2, 1, -1], [-1, 1, 0, -1, 1, 1, -2, 1, 2, 0, -1, 1], [0, -1, 2, 1, -2, 0, 1, -1, 1, -1, 0, 2], [2, 1, -1, 0, 1, -2, 1, 2, -1, 0, 1, -1], [-1, 0, 1, 2, -1, 1, 0, -1, 2, -2, 1, 0], [1, -1, 2, -1, 0, 2, -1, 0, 1, 1, -1, 2], [0, 2, -1, 1, 1, -1, 2, -1, 0, 1, 2, -1]]\ntarget = 3",
  },

  "shortest-common-supersequence": {
    standard: 'str1 = "abacbdcefghi"\nstr2 = "cabdbefagkij"',
    large: 'str1 = "abacbdcefghijklmnpqr"\nstr2 = "cabdbefagikjlmnoqprs"',
  },

  "count-vowels-permutation": {
    standard: "n = 18",
    large: "n = 35",
  },

  "minimum-insertion-steps-to-make-a-string-palindrome": {
    standard: 's = "mbadmcabed"',
    large: 's = "mbadmcabedfgbm"',
  },

  "minimum-difficulty-of-a-job-schedule": {
    standard:
      "jobDifficulty = [11, 7, 15, 4, 9, 13, 6, 12, 5, 14, 8, 10]\nd = 5",
    large:
      "jobDifficulty = [12, 8, 16, 5, 11, 14, 7, 13, 6, 18, 9, 15, 4, 12, 10, 17, 8, 11]\nd = 7",
    extra: [
      {
        label: "Không đủ việc cho số ngày",
        input: "jobDifficulty = [6, 5, 4, 3]\nd = 6",
      },
    ],
  },

  "stone-game-iii": {
    standard:
      "stoneValue = [3, -2, 5, 4, -6, 7, 2, -4, 6, 1, -5, 8, -3, 4, 2, -7, 5, 3]",
    large:
      "stoneValue = [3, -2, 5, 4, -6, 7, 2, -4, 6, 1, -5, 8, -3, 4, 2, -7, 5, 3, -1, 6, -4, 7, 2, -5, 4, 3, -6, 8, -2, 5, -3, 4, 1, 6]",
    extra: [
      {
        label: "Hòa nhau",
        input: "stoneValue = [1, 2, 3, 6, 1, 2, 3, 6]",
      },
    ],
  },

  "minimum-cost-to-cut-a-stick": {
    standard: "n = 40\ncuts = [5, 12, 3, 27, 19, 34, 8, 23]",
    large:
      "n = 100\ncuts = [14, 7, 29, 42, 19, 63, 51, 88, 35, 74, 92, 60, 22]",
  },

  "odd-even-jump": {
    standard:
      "arr = [10, 13, 12, 14, 15, 9, 11, 16, 14, 17, 13, 18, 15, 19, 16, 20, 18, 21]",
    large:
      "arr = [10, 13, 12, 14, 15, 9, 11, 16, 14, 17, 13, 18, 15, 19, 16, 20, 18, 21, 17, 22, 19, 24, 20, 23, 21, 26, 22, 25, 24, 28, 25, 27, 26, 29]",
  },
};
