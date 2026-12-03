/* Multi-scale simulation datasets for math, bits, number theory & geometry visualizers (26 slugs). */
export default {
  "reverse-integer": {
    standard: "x = -123456789",
    large: "x = 1463847412",
    extra: [
      { label: "Tràn 32-bit (trả về 0)", input: "x = 1534236469" },
    ],
  },

  "palindrome-number": {
    standard: "x = 1234567654321",
    large: "x = 123456787654321",
    extra: [
      { label: "Lệch ở cặp giữa (false)", input: "x = 123456789654321" },
    ],
  },

  "divide-two-integers": {
    standard: "dividend = 19473554\ndivisor = 13",
    large: "dividend = -1476395003\ndivisor = 11",
    extra: [
      { label: "Số âm chia số âm", input: "dividend = -2147483647\ndivisor = -3" },
    ],
  },

  "powx-n": {
    standard: "x = 1.0001\nn = 43690",
    large: "x = 1.0000001\nn = 178956970",
    extra: [
      { label: "Số mũ âm (nghịch đảo)", input: "x = 2\nn = -13" },
    ],
  },

  "permutation-sequence": {
    standard: "n = 8\nk = 25000",
    large: "n = 9\nk = 219640",
    extra: [
      { label: "Hoán vị cuối cùng (9!)", input: "n = 9\nk = 362880" },
    ],
  },

  "sqrtx": {
    standard: "x = 10000000",
    large: "x = 2147395599",
    extra: [
      { label: "Số chính phương 2^30", input: "x = 1073741824" },
    ],
  },

  "valid-perfect-square": {
    standard: "num = 15186609",
    large: "num = 2147395600",
    extra: [
      { label: "Cận dưới số chính phương (false)", input: "num = 2147395599" },
    ],
  },

  "max-points-on-a-line": {
    standard: "points = [[0, 0], [2, 1], [4, 2], [6, 3], [8, 4], [1, 5], [3, 4], [5, 3], [7, 2], [2, 6], [2, 3], [6, 1]]",
    large: "points = [[0, 0], [1, 2], [2, 4], [3, 6], [4, 8], [5, 10], [6, 12], [0, 5], [2, 5], [4, 5], [6, 5], [1, 1], [3, 2], [5, 3], [7, 4], [2, 1], [4, 2], [6, 3], [1, 7], [5, 8]]",
  },

  "reverse-bits": {
    standard: "n = 2863311530",
    large: "n = 3989525555",
    extra: [
      { label: "31 bit 1 (0xFFFFFFFD)", input: "n = 4294967293" },
    ],
  },

  "number-of-1-bits": {
    standard: "n = 1431655765",
    large: "n = 2147483647",
    extra: [
      { label: "8 bit toàn 1 (255)", input: "n = 255" },
    ],
  },

  "happy-number": {
    standard: "n = 987654321",
    large: "n = 987654304",
    extra: [
      { label: "Số vui chuỗi dài (true)", input: "n = 78999" },
    ],
  },

  "power-of-three": {
    standard: "n = 4782969",
    large: "n = 1162261467",
    extra: [
      { label: "Chia hết nhiều lần rồi dừng (false)", input: "n = 143489070" },
    ],
  },

  "power-of-two": {
    standard: "n = 128",
    large: "n = 1048576",
    extra: [
      { label: "Không phải lũy thừa của 2", input: "n = 214" },
    ],
  },

  "number-of-digit-one": {
    standard: "n = 81492513",
    large: "n = 1987654321",
    extra: [
      { label: "Toàn chữ số 1 (1111111)", input: "n = 1111111" },
    ],
  },

  "add-digits": {
    standard: "num = 1999999999",
    large: "num = 299999999999999",
  },

  "ugly-number": {
    standard: "n = 7776000",
    large: "n = 1415577600",
    extra: [
      { label: "Còn thừa số nguyên tố 7 (false)", input: "n = 14515200" },
    ],
  },

  "nim-game": {
    standard: "n = 20",
    large: "n = 36",
    extra: [
      { label: "Người đi trước thắng (n = 19)", input: "n = 19" },
    ],
  },

  "counting-bits": {
    standard: "n = 20",
    large: "n = 48",
  },

  "hamming-distance": {
    standard: "x = 987654321\ny = 123456789",
    large: "x = 1431655765\ny = 715827882",
    extra: [
      { label: "Hai số giống hệt nhau (0)", input: "x = 1048575\ny = 1048575" },
    ],
  },

  "number-complement": {
    standard: "num = 715827",
    large: "num = 1431655765",
  },

  "fibonacci-number": {
    standard: "n = 20",
    large: "n = 40",
  },

  "find-the-closest-palindrome": {
    standard: 'n = "1234567890"',
    large: 'n = "999999999999999"',
    extra: [
      { label: "Đã đối xứng sẵn (loại chính nó)", input: 'n = "123454321"' },
    ],
  },

  "erect-the-fence": {
    standard: "trees = [[0, 3], [1, 1], [2, 2], [4, 4], [0, 0], [1, 2], [3, 1], [3, 3], [5, 2], [4, 0], [2, 5], [6, 3], [5, 5], [3, 5], [1, 4], [4, 2]]",
    large: "trees = [[0, 4], [1, 1], [2, 0], [4, 0], [6, 0], [8, 1], [10, 3], [11, 6], [10, 9], [8, 11], [5, 12], [2, 11], [0, 8], [0, 6], [2, 3], [3, 5], [4, 2], [5, 4], [6, 6], [7, 3], [8, 5], [9, 7], [7, 8], [6, 10], [4, 9], [3, 8], [2, 6], [5, 7], [7, 5], [4, 6]]",
  },

  "kth-smallest-number-in-multiplication-table": {
    standard: "m = 10\nn = 12\nk = 65",
    large: "m = 16\nn = 18\nk = 150",
    extra: [
      { label: "Bảng vuông 12×12, trung vị", input: "m = 12\nn = 12\nk = 72" },
    ],
  },

  "reaching-points": {
    standard: "sx = 1\nsy = 1\ntx = 2584\nty = 4181",
    large: "sx = 1\nsy = 1\ntx = 1346269\nty = 2178309",
    extra: [
      { label: "Không tới được (false)", input: "sx = 2\nsy = 3\ntx = 1597\nty = 2584" },
    ],
  },

  "consecutive-numbers-sum": {
    standard: "n = 945",
    large: "n = 15015",
    extra: [
      { label: "Lũy thừa của 2 (chỉ 1 cách)", input: "n = 1024" },
    ],
  },
};
