/* Simulation datasets for binary trees, BSTs, and n-ary trees (trees.js). */
export default {
  "binary-tree-inorder-traversal": {
    standard:
      "root = [10, 5, 18, 3, 7, 14, 22, 1, 4, 6, 9, 12, 16, 20, null, null, 2, null, null, null, null, 8, null, 11]",
    large:
      "root = [16, 8, 24, 4, 12, 20, 28, 2, 6, 10, 14, 18, 22, 26, 30, 1, null, 5, 7, 9, 11, 13, 15, 17, 19, null, 23, 25, 27, 29, 31]",
    extra: [
      {
        label: "Cây lệch trái",
        input: "root = [9, 8, null, 7, null, 6, null, 5, null, 4, null, 3, null, 2, null, 1]",
      },
    ],
  },

  "binary-tree-preorder-traversal": {
    standard:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 10, 11, 12, null, 13, null, null, 14, null, 15, 16]",
    large:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, 18, 19, null, 20, 21, 22, 23, null, 24, 25, null, 26, 27]",
    extra: [
      {
        label: "Cây lệch phải",
        input: "root = [1, null, 2, null, 3, null, 4, null, 5, null, 6, null, 7, null, 8, null, 9]",
      },
    ],
  },

  "binary-tree-postorder-traversal": {
    standard:
      "root = [50, 20, 80, 10, 35, 65, 95, 5, 15, 28, 42, 58, null, 88, 99, null, null, 12, null, null, 31]",
    large:
      "root = [100, 50, 150, 25, 75, 125, 175, 12, 37, 62, 87, 112, 137, 162, 187, 6, 18, 31, null, 56, 68, 81, 93, null, 118, 131, 143, 156, null, 181, 194]",
    extra: [
      {
        label: "Cây nhị phân đầy đủ",
        input: "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]",
      },
    ],
  },

  "unique-binary-search-trees": {
    standard: "n = 10",
    large: "n = 18",
    extra: [
      {
        label: "Cỡ nhỏ (n = 5)",
        input: "n = 5",
      },
    ],
  },

  "validate-binary-search-tree": {
    standard:
      "root = [50, 25, 75, 12, 37, 62, 88, 6, 18, 30, 44, 56, 68, 82, 95, null, 9, null, null, 27, null, null, null, 53]",
    large:
      "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94, 3, 9, 15, 21, 28, 34, 41, 47, 53, 59, null, 72, 78, 84, 91, 97]",
    extra: [
      {
        label: "Sai ở tầng sâu (bẫy tổ tiên)",
        input: "root = [50, 25, 75, 12, 37, 62, 88, 6, 18, 30, 52, 56, 68, 82, 95]",
      },
    ],
  },

  "recover-binary-search-tree": {
    standard:
      "root = [50, 25, 75, 12, 37, 62, 88, 6, 68, 30, 44, 56, 18, 82, 95]",
    large:
      "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94, 3, 9, 15, 84, 28, 34, 41, 47, 53, 59, null, 72, 78, 21, 91, 97]",
    extra: [
      {
        label: "Hoán đổi hai nút kề nhau",
        input: "root = [44, 25, 75, 12, 37, 62, 88, 6, 18, 30, 50, 56, 68, 82, 95]",
      },
    ],
  },

  "same-tree": {
    standard:
      "p = [10, 5, 18, 3, 7, 14, 22, 1, 4, null, 9, 12, 16, 20, 25, null, 2, null, null, 8]\nq = [10, 5, 18, 3, 7, 14, 22, 1, 4, null, 9, 12, 16, 20, 25, null, 2, null, null, 8]",
    large:
      "p = [16, 8, 24, 4, 12, 20, 28, 2, 6, 10, 14, 18, 22, 26, 30, 1, 3, 5, 7, 9, null, 13, 15, 17, 19, 21, 23, null, 27, 29, 31]\nq = [16, 8, 24, 4, 12, 20, 28, 2, 6, 10, 14, 18, 22, 26, 30, 1, 3, 5, 7, 9, null, 13, 15, 17, 19, 21, 23, null, 27, 29, 31]",
    extra: [
      {
        label: "Khác nhau ở lá sâu",
        input:
          "p = [10, 5, 18, 3, 7, 14, 22, 1, 4, null, 9, 12, 16, 20, 25, null, 2, null, null, 8]\nq = [10, 5, 18, 3, 7, 14, 22, 1, 4, null, 9, 12, 16, 20, 99, null, 2, null, null, 8]",
      },
    ],
  },

  "symmetric-tree": {
    standard:
      "root = [1, 2, 2, 3, 4, 4, 3, 5, 6, null, 7, 7, null, 6, 5, 8, null, null, 9, 10, 11, 11, 10, 9, null, null, 8]",
    large:
      "root = [1, 2, 2, 3, 4, 4, 3, 5, 6, 7, 8, 8, 7, 6, 5, 9, 10, 11, 12, 13, 14, 15, 16, 16, 15, 14, 13, 12, 11, 10, 9]",
    extra: [
      {
        label: "Lệch đối xứng ở tầng sâu",
        input:
          "root = [1, 2, 2, 3, 4, 4, 3, 5, 6, null, 7, 7, null, 6, 5, 8, null, null, 9, 10, 11, 12, 10, 9, null, null, 8]",
      },
    ],
  },

  "binary-tree-zigzag-level-order-traversal": {
    standard:
      "root = [3, 9, 20, 4, 11, 15, 7, 1, 6, null, 13, 12, 17, 2, 8, null, null, 5, null, null, 14, null, null, null, 19]",
    large:
      "root = [50, 25, 75, 12, 37, 62, 88, 6, 18, 30, 44, 56, 68, 82, 95, 3, null, 15, 21, 27, 33, null, 47, 53, null, 65, 71, 79, null, 91, 98, 1, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 99]",
    extra: [
      {
        label: "Cây nhiều tầng (7 mức)",
        input:
          "root = [1, 2, 3, 4, 5, null, 6, 7, null, null, 8, 9, null, 10, 11, null, 12, 13, null, null, 14, null, null, 15, null, null, 16, 17, null, null, 18, 19]",
      },
    ],
  },

  "construct-binary-tree-from-preorder-and-inorder-traversal": {
    standard:
      "preorder = [50, 25, 12, 6, 18, 15, 37, 30, 75, 62, 56, 60, 68, 88, 95]\ninorder = [6, 12, 15, 18, 25, 30, 37, 50, 56, 60, 62, 68, 75, 88, 95]",
    large:
      "preorder = [50, 25, 12, 6, 3, 9, 18, 15, 21, 37, 31, 28, 43, 40, 46, 75, 62, 56, 59, 68, 65, 88, 81, 84, 94, 91]\ninorder = [3, 6, 9, 12, 15, 18, 21, 25, 28, 31, 37, 40, 43, 46, 50, 56, 59, 62, 65, 68, 75, 81, 84, 88, 91, 94]",
    extra: [
      {
        label: "Cây lệch trái hoàn toàn",
        input:
          "preorder = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]\ninorder = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]",
      },
    ],
  },

  "convert-sorted-array-to-binary-search-tree": {
    standard: "nums = [-42, -35, -24, -18, -11, -5, -1, 0, 4, 9, 15, 22, 29, 37, 48]",
    large:
      "nums = [-95, -88, -79, -71, -63, -54, -47, -38, -31, -24, -17, -11, -6, -2, 0, 3, 8, 14, 19, 25, 32, 39, 46, 53, 61, 69, 77, 86, 94]",
    extra: [
      {
        label: "Mảng 12 phần tử dương",
        input: "nums = [2, 5, 8, 12, 16, 21, 27, 34, 41, 49, 58, 67]",
      },
    ],
  },

  "balanced-binary-tree": {
    standard:
      "root = [10, 5, 18, 3, 7, 14, 22, 1, 4, 6, 9, 12, 16, 20, null, null, 2, null, null, null, null, 8]",
    large:
      "root = [16, 8, 24, 4, 12, 20, 28, 2, 6, 10, 14, 18, 22, 26, 30, 1, 3, 5, null, 9, 11, 13, 15, 17, 19, 21, null, 25, 27, 29, 31]",
    extra: [
      {
        label: "Cây mất cân bằng ở nhánh sâu",
        input:
          "root = [10, 5, 18, 3, 7, 14, 22, 1, null, null, 9, null, null, null, null, 0, null, 8, null, null, null, 7]",
      },
    ],
  },

  "minimum-depth-of-binary-tree": {
    standard:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, 19, 20]",
    large:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37]",
    extra: [
      {
        label: "Lá cạn ở nhánh phải (BFS dừng sớm)",
        input:
          "root = [1, 2, 3, 4, 5, null, null, 6, 7, 8, 9, 10, null, null, 11, 12, null, null, null, 13]",
      },
    ],
  },

  "path-sum": {
    standard:
      "root = [5, 4, 8, 11, 6, 13, 4, 7, 2, null, 9, 3, 1, 5, 10, null, null, 4, null, null, 1, null, null, null, null, 6]\ntargetSum = 28",
    large:
      "root = [10, 5, 12, 4, 7, 9, 15, 2, 6, 3, 8, 1, 11, 6, 14, 3, 1, null, 4, 5, null, 2, 7, null, 9, 4, null, 8, 3, 5, 2]\ntargetSum = 53",
    extra: [
      {
        label: "Không tìm thấy đường đi",
        input:
          "root = [5, 4, 8, 11, 6, 13, 4, 7, 2, null, 9, 3, 1, 5, 10]\ntargetSum = 99",
      },
    ],
  },

  "path-sum-ii": {
    standard:
      "root = [5, 4, 8, 11, 9, 13, 4, 7, 2, 4, 1, 3, 1, 5, 1, null, null, null, null, null, null, 3, null, null, null, null, null, null, null, 4]\ntargetSum = 22",
    large:
      "root = [8, 4, 6, 5, 7, 9, 5, 3, 2, 1, 6, 2, 4, 3, 7, 5, 1, 6, 2, 5, 3, null, null, 1, 4, null, 2, 3, 1, 1, 2]\ntargetSum = 25",
    extra: [
      {
        label: "Có giá trị âm",
        input:
          "root = [10, 5, -3, 3, 2, 8, 11, 3, -2, null, 4, 1, 6, -5, -2]\ntargetSum = 16",
      },
    ],
  },

  "flatten-binary-tree-to-linked-list": {
    standard:
      "root = [1, 2, 9, 3, 6, 10, 13, 4, 5, 7, 8, 11, 12, 14, 15]",
    large:
      "root = [1, 2, 14, 3, 8, 15, 20, 4, 6, 9, 12, 16, 18, 21, 24, 5, null, 7, null, 10, 11, 13, null, 17, null, 19, null, 22, 23, 25]",
    extra: [
      {
        label: "Cây lệch trái hoàn toàn",
        input: "root = [1, 2, null, 3, null, 4, null, 5, null, 6, null, 7, null, 8, null, 9, null, 10]",
      },
    ],
  },

  "populating-next-right-pointers-in-each-node": {
    standard: "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]",
    large:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]",
    extra: [
      {
        label: "Cây hoàn hảo 3 tầng",
        input: "root = [10, 20, 30, 40, 50, 60, 70]",
      },
    ],
  },

  "binary-tree-maximum-path-sum": {
    standard:
      "root = [-10, 9, 20, -4, 6, 15, 7, 12, -3, 5, -8, 11, -2, 14, 9, null, null, null, null, 8, null, -5, 6]",
    large:
      "root = [-15, 12, 24, -6, 18, -9, 16, 14, -5, 11, 22, 7, -4, 19, 13, 8, -2, null, 10, -7, 9, 15, -3, 6, 12, -8, 4, 17, -1, 10, 5]",
    extra: [
      {
        label: "Toàn số âm",
        input: "root = [-12, -8, -15, -4, -9, -11, -20, -7, -3, null, -6]",
      },
    ],
  },

  "sum-root-to-leaf-numbers": {
    standard:
      "root = [4, 9, 2, 5, 1, 7, 8, 3, null, 6, 0, 2, 4, null, 9, 1, 5]",
    large:
      "root = [3, 7, 5, 2, 9, 4, 8, 1, 6, 0, 4, 8, 3, 2, 7, 5, 9, null, 2, 4, 1, 7, null, 6, 3, 0, 8, 5, 1, 9, 2]",
    extra: [
      {
        label: "Chứa chữ số 0 ở tầng giữa",
        input: "root = [1, 0, 2, 0, 5, 0, 3, 4, null, 0, 8, null, 9]",
      },
    ],
  },

  "binary-search-tree-iterator": {
    standard:
      "root = [50, 25, 75, 12, 37, 62, 88, 6, 18, 30, 44, 56, 68, 82, 95]",
    large:
      "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94, 3, 9, 15, null, 28, 34, 41, 47, 53, 59, null, 72, 78, 84, 91]",
    extra: [
      {
        label: "BST lệch trái (đẩy sâu ngăn xếp)",
        input: "root = [50, 45, null, 40, null, 35, null, 30, null, 25, null, 20, null, 15, null, 10, null, 5]",
      },
    ],
  },

  "binary-tree-right-side-view": {
    standard:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, null, 12, 13, null, 14, 15, null, null, null, 16, null, null, null, 17]",
    large:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, null, 14, 15, 16, 17, 18, null, 19, 20, null, null, null, null, null, null, null, 21, 22, null, 23, null, null, 24, null, 25, null, null, null, 26, null, null, 27]",
    extra: [
      {
        label: "Nhánh trái sâu hơn hẳn nhánh phải",
        input: "root = [1, 2, 3, 4, 5, null, null, 6, 7, null, null, 8, null, 9, 10, null, 11, null, null, 12, 13]",
      },
    ],
  },

  "count-complete-tree-nodes": {
    standard:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]",
    large:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45]",
    extra: [
      {
        label: "Cây đầy hoàn hảo (15 nút)",
        input: "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]",
      },
    ],
  },

  "kth-smallest-element-in-a-bst": {
    standard:
      "root = [50, 25, 75, 12, 37, 62, 88, 6, 18, 30, 44, 56, 68, 82, 95, null, 9, null, null, 27]\nk = 14",
    large:
      "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94, 3, 9, 15, 21, 28, 34, 41, 47, 53, 59, null, 72, 78, 84, 91, 97]\nk = 25",
    extra: [
      {
        label: "Phần tử nhỏ nhất (k = 1)",
        input: "root = [50, 25, 75, 12, 37, 62, 88, 6, 18, 30, 44, 56, 68, 82, 95]\nk = 1",
      },
    ],
  },

  "lowest-common-ancestor-of-a-binary-tree": {
    standard:
      "root = [3, 5, 1, 6, 2, 0, 8, 11, 12, 7, 4, 13, 14, 15, 16, null, null, null, null, 19, 20, null, 21]\np = 19\nq = 21",
    large:
      "root = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250, 260, 270, 280, 290]\np = 240\nq = 290",
    extra: [
      {
        label: "Một nút là tổ tiên của nút kia",
        input:
          "root = [3, 5, 1, 6, 2, 0, 8, 11, 12, 7, 4, 13, 14, 15, 16, null, null, null, null, 19, 20]\np = 2\nq = 20",
      },
    ],
  },

  "binary-tree-paths": {
    standard:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, null, 9, 10, null, 11, 12, 13, null, null, 14, 15]",
    large:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, 17, 18, 19, null, 20, 21, null, 22, 23, 24, 25, null, 26, 27]",
    extra: [
      {
        label: "Cây một nhánh duy nhất",
        input: "root = [1, 2, null, 3, null, 4, null, 5, null, 6, null, 7, null, 8]",
      },
    ],
  },

  "serialize-and-deserialize-binary-tree": {
    standard:
      "root = [1, 2, 3, 4, 5, null, 6, 7, 8, null, 9, 10, 11, null, null, 12, null, 13, 14, null, null, null, 15]",
    large:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 10, 11, 12, 13, 14, 15, null, 16, 17, 18, 19, null, 20, 21, null, 22, 23, null, 24, 25]",
    extra: [
      {
        label: "Cây thưa nhiều nút rỗng",
        input: "root = [1, 2, null, 3, 4, null, null, 5, null, 6, 7, null, null, 8, 9]",
      },
    ],
  },

  "house-robber-iii": {
    standard:
      "root = [12, 4, 8, 15, 7, 3, 11, 2, 14, 6, 19, 10, 5, 9, 16, null, null, 8, 3]",
    large:
      "root = [15, 9, 11, 18, 6, 14, 8, 7, 22, 13, 5, 19, 10, 4, 21, 12, 3, 8, 16, 9, 11, 6, 20, 4, 15, 7, 13, 17, 5]",
    extra: [
      {
        label: "Bỏ qua 2 tầng liên tiếp tối ưu hơn",
        input: "root = [20, 4, 5, 3, 2, 1, 4, 25, 18, null, null, 22, 19]",
      },
    ],
  },

  "sum-of-left-leaves": {
    standard:
      "root = [10, 9, 20, 4, 12, 15, 7, 3, 8, null, 6, 11, null, 5, 14, null, null, 2, null, 13]",
    large:
      "root = [30, 18, 42, 11, 25, 36, 51, 7, 14, 21, 29, 33, 39, 47, 58, 4, null, 12, 16, 19, null, 27, 31, 32, null, 37, 41, 45, 49, 54, 62]",
    extra: [
      {
        label: "Không có lá trái nào",
        input: "root = [1, null, 2, null, 3, null, 4, null, 5, null, 6, null, 7, null, 8]",
      },
    ],
  },

  "minimum-absolute-difference-in-bst": {
    standard:
      "root = [50, 22, 78, 10, 38, 64, 92, 4, 16, 29, 48, 56, 71, 85, 99, null, null, null, null, null, null, null, 49]",
    large:
      "root = [100, 50, 150, 24, 76, 124, 176, 12, 36, 62, 88, 112, 138, 164, 188, 5, 18, 30, 42, 55, 69, 82, 95, 106, 118, 131, 144, 158, 170, 182, 196]",
    extra: [
      {
        label: "Khoảng cách nhỏ nhất giữa gốc và lá sâu",
        input: "root = [50, 20, 80, 10, 40, 65, 95, null, null, 30, 48, null, null, null, null, null, null, null, 49]",
      },
    ],
  },

  "diameter-of-binary-tree": {
    standard:
      "root = [1, 2, 3, 4, 5, null, null, 6, 7, 8, 9, 10, null, null, 11, 12, null, null, 13, 14, null, null, null, null, 15, null, 16, null, null, 17]",
    large:
      "root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, null, 14, 15, 16, 17, null, 18, 19, 20, null, 21, 22, null, 23, 24, 25, null, null, 26, null, null, 27, 28, null, null, 29]",
    extra: [
      {
        label: "Đường kính đi qua gốc",
        input: "root = [1, 2, 3, 4, 5, 6, 7, 8, null, null, 9, null, 10, null, 11, 12, null, null, null, null, null, null, 13]",
      },
    ],
  },

  "subtree-of-another-tree": {
    standard:
      "root = [10, 4, 8, 1, 2, 4, 9, 7, null, 5, 99, 1, 2, 11, 12, null, null, null, null, null, null, 7, null, 5, 6]\nsubRoot = [4, 1, 2, 7, null, 5, 6]",
    large:
      "root = [20, 12, 15, 8, 14, 10, 12, 5, 9, 13, 16, 7, 11, 8, 14, 3, 6, null, null, null, null, null, null, 4, null, null, null, 5, 9, 13, 16]\nsubRoot = [12, 8, 14, 5, 9, 13, 16]",
    extra: [
      {
        label: "Bẫy gần giống (dư 1 lá nên không khớp)",
        input:
          "root = [10, 4, 8, 1, 2, 4, 9, 7, null, 5, 99, 1, 2, 11, 12, null, null, null, null, null, null, 7, null, 5, 6, null, null, null, null, 88]\nsubRoot = [4, 1, 2, 7, null, 5, 6]",
      },
    ],
  },

  "n-ary-tree-preorder-traversal": {
    standard:
      "root = [1, [2, [5, [11], [12]], [6], [7, [13]]], [3, [8, [14], [15]], [9]], [4, [10, [16], [17], [18]]]]",
    large:
      "root = [1, [2, [6, [15], [16, [25], [26]]], [7, [17], [18]], [8]], [3, [9, [19], [20]], [10, [21, [27], [28]]]], [4, [11, [22]], [12]], [5, [13, [23], [24, [29], [30]]], [14]]]",
    extra: [
      {
        label: "Cây rộng nhiều nhánh",
        input: "root = [1, [2, [7], [8]], [3, [9]], [4, [10], [11], [12]], [5, [13], [14]], [6, [15], [16]]]",
      },
    ],
  },

  "merge-two-binary-trees": {
    standard:
      "root1 = [1, 3, 2, 5, 4, null, 7, 8, null, 6, 2, 1, 9]\nroot2 = [2, 1, 3, null, 4, 6, 7, 3, 5, 2, null, 4, 8]",
    large:
      "root1 = [4, 2, 7, 1, 5, 3, 9, 6, null, 2, 8, 4, null, 5, 1, 3, 7, null, 4, 2, 6]\nroot2 = [3, 6, 1, 4, null, 8, 2, 5, 2, 7, 3, 1, 9, null, 4, 6, null, 5, 3, 8, 2]",
    extra: [
      {
        label: "Hai cây gần như rời nhau",
        input:
          "root1 = [10, 5, null, 3, 7, 1, 4, 6, 8]\nroot2 = [5, null, 15, 12, 20, 11, 14, 18, 25]",
      },
    ],
  },

  "search-in-a-binary-search-tree": {
    standard:
      "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94, null, 9, 15, null, null, 34, 41, null, null, null, 65, 72]\nval = 65",
    large:
      "root = [64, 32, 96, 16, 48, 80, 112, 8, 24, 40, 56, 72, 88, 104, 120, 4, 12, 20, 28, 36, 44, 52, 60, 68, 76, 84, 92, 100, 108, 116, 124, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 86]\nval = 86",
    extra: [
      {
        label: "Không tìm thấy trong BST",
        input:
          "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94, null, 9, 15, null, null, 34, 41]\nval = 36",
      },
    ],
  },

  "range-sum-of-bst": {
    standard:
      "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94, null, 9, 15, null, 28, 34, 41, 47]\nlow = 28\nhigh = 72",
    large:
      "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94, 3, 9, 15, 21, 28, 34, 41, 47, 53, 59, 65, 72, 78, 84, 91, 97]\nlow = 22\nhigh = 79",
    extra: [
      {
        label: "Khoảng hẹp (cắt tỉa mạnh)",
        input:
          "root = [50, 25, 75, 12, 38, 62, 88, 6, 18, 31, 44, 56, 69, 81, 94]\nlow = 30\nhigh = 45",
      },
    ],
  },

  "binary-tree-cameras": {
    standard:
      "root = [0, 0, 0, 0, null, 0, 0, 0, 0, 0, null, null, 0, null, null, 0, 0, null, 0, 0, null, 0, null, null, 0]",
    large:
      "root = [0, 0, 0, 0, 0, 0, 0, 0, 0, null, 0, 0, null, 0, 0, 0, null, 0, 0, 0, null, null, 0, 0, 0, null, 0, 0, null, 0, 0, null, 0, null, 0]",
    extra: [
      {
        label: "Gốc tự phải đặt camera",
        input: "root = [0, 0, 0, 0, 0, 0, 0, 0, null, 0, null, 0, null, 0]",
      },
    ],
  },

  "recover-a-tree-from-preorder-traversal": {
    standard: 'traversal = "1-2--3---4----5---6--7---8-9--10---11----12--13---14---15"',
    large:
      'traversal = "10-20--30---40----50-----60----55---45----52----53--35---42----57---48-25--32---41----51----59---44--38---46----54-----62----58---49----56"',
    extra: [
      {
        label: "Nhánh sâu rồi nhảy ngược về gốc",
        input: 'traversal = "1-2--3---4----5-----6------7-8--9---10----11---12--13"',
      },
    ],
  },
};
