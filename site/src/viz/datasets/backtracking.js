/* Rich multi-scale simulation datasets for Backtracking visualizers (backtracking.js). */

export default {
  "letter-combinations-of-a-phone-number": {
    standard: 'digits = "2345"',
    large: 'digits = "72345"',
  },

  "generate-parentheses": {
    standard: "n = 4",
    large: "n = 6",
  },

  "sudoku-solver": {
    standard:
      'board = [[".",".",".","6","7",".","9","1","."],["6","7",".","1",".","5",".","4","8"],["1","9","8",".","4",".","5",".","7"],[".",".",".","7",".","1",".","2","."],["4",".","6",".","5","3",".",".","1"],["7","1","3","9",".",".",".",".","."],[".",".",".","5",".","7",".","8","4"],[".","8",".","4",".","9","6","3","5"],[".","4","5","2",".","6",".","7","."]]',
    large:
      'board = [["5",".",".",".","7",".",".",".","."],["6","7",".","1",".","5","3","4","."],[".",".","8","3",".","2",".","6","7"],["8","5",".",".",".","1",".",".","."],["4",".",".",".","5",".",".","9","."],[".",".",".",".",".","4",".",".","6"],[".",".","1","5",".",".",".",".","."],[".","8","7",".","1",".",".",".","5"],["3","4","5",".",".","6",".","7","9"]]',
  },

  "combination-sum": {
    standard: "candidates = [2, 3, 5, 7, 11]\ntarget = 15",
    large: "candidates = [2, 3, 4, 6, 7, 9]\ntarget = 20",
    extra: [
      {
        label: "Không có tổ hợp nào",
        input: "candidates = [2, 4, 6, 8]\ntarget = 15",
      },
    ],
  },

  "combination-sum-ii": {
    standard:
      "candidates = [10, 1, 2, 7, 6, 1, 5, 2, 3, 4, 8, 5]\ntarget = 11",
    large:
      "candidates = [1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 7, 8, 9, 10, 4, 6]\ntarget = 15",
    extra: [
      {
        label: "Nhiều phần tử trùng nhau",
        input: "candidates = [2, 2, 2, 2, 3, 3, 3, 5, 5, 7]\ntarget = 12",
      },
    ],
  },

  "permutations-ii": {
    standard: "nums = [1, 1, 2, 2, 3]",
    large: "nums = [1, 1, 1, 2, 2, 3, 4]",
  },

  combinations: {
    standard: "n = 8\nk = 3",
    large: "n = 11\nk = 4",
  },

  "subsets-ii": {
    standard: "nums = [1, 2, 2, 3, 3, 4, 5]",
    large: "nums = [1, 1, 2, 2, 3, 3, 4, 4, 5, 6, 7]",
  },

  "n-queens-ii": {
    standard: "n = 5",
    large: "n = 6",
    extra: [{ label: "Không có nghiệm (n = 3)", input: "n = 3" }],
  },

  "restore-ip-addresses": {
    standard: 's = "192168112"',
    large: 's = "12121212"',
    extra: [
      { label: "Có số 0 đứng đầu", input: 's = "10010010"' },
    ],
  },

  "palindrome-partitioning": {
    standard: 's = "aabacabaa"',
    large: 's = "aabbccbbabba"',
  },

  "word-break-ii": {
    standard:
      's = "catsanddogcatanddog"\nwordDict = ["cat", "cats", "and", "sand", "dog", "an", "d", "at", "c"]',
    large:
      's = "catsanddogcatsanddog"\nwordDict = ["cat", "cats", "and", "sand", "dog", "an", "d", "do", "g", "ca", "t"]',
    extra: [
      {
        label: "Không ghép thành câu được",
        input:
          's = "catsanddogcatsandx"\nwordDict = ["cat", "cats", "and", "sand", "dog"]',
      },
    ],
  },

  "expression-add-operators": {
    standard: 'num = "1234"\ntarget = 10',
    large: 'num = "123456"\ntarget = 35',
    extra: [
      { label: "Chứa chữ số 0", input: 'num = "1050"\ntarget = 5' },
    ],
  },

  "remove-invalid-parentheses": {
    standard: 's = ")))((a)b))((c()"',
    large: 's = ")))))((a)b)())((((c))"',
    extra: [
      { label: "Đã cân bằng sẵn", input: 's = "(a(b)c)(d(e))"' },
    ],
  },

  "concatenated-words": {
    standard:
      'words = ["cat", "cats", "dog", "rat", "bat", "hat", "catsdogcats", "dogcatsdog", "ratcatdogcat", "batcathat", "catdograt", "hippopotamuses", "dogratbat", "catsrat", "hatdogcat", "catbathatdog", "elephant", "ratbathat"]',
    large:
      'words = ["sun", "moon", "star", "sky", "sea", "red", "blue", "gold", "fire", "ice", "wind", "rain", "sunmoon", "starlight", "sunstar", "moonsea", "redblue", "goldfire", "icewind", "sunmoonstar", "redbluegold", "fireicewind", "skyseared", "sunrainwind", "moonstarblue", "goldseafire", "iceskyrain", "sunmoonstarsea", "redbluegoldfire", "windrainicefire", "constellation", "skymoonstarblue", "searedgoldwind", "sunfireicewindrain"]',
  },

  "24-game": {
    standard: "cards = [1, 3, 4, 6]",
    large: "cards = [3, 3, 8, 8]",
    extra: [{ label: "Không thể tạo 24", input: "cards = [1, 1, 1, 2]" }],
  },

  "stickers-to-spell-word": {
    standard:
      'stickers = ["abc", "abd", "acd", "bcd", "abe", "cde", "aef", "bdf"]\ntarget = "aabbccddeeff"',
    large:
      'stickers = ["abc", "abd", "acd", "bcd", "abe", "cde", "aef", "bdf", "ceg", "dfg"]\ntarget = "aabbccddeeffgg"',
    extra: [
      {
        label: "Thiếu ký tự (không ghép được)",
        input:
          'stickers = ["with", "example", "science", "planet"]\ntarget = "thehatquiz"',
      },
    ],
  },

  "unique-paths-iii": {
    standard:
      "grid = [[1, 0, 0, 0], [0, 0, -1, 0], [0, 0, 0, 0], [0, 0, 0, 2]]",
    large:
      "grid = [[1, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, -1, -1, 2]]",
    extra: [
      {
        label: "Không có đường đi qua hết ô",
        input:
          "grid = [[1, 0, 0, 0], [0, -1, 0, 0], [0, 0, 0, 2], [0, 0, 0, -1]]",
      },
    ],
  },
};
