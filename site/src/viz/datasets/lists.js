/* Simulation datasets for linked lists (lists.js). */
export default {
  "add-two-numbers": {
    standard: "l1 = [9, 4, 8, 7, 5, 9, 2, 6, 8, 9]\nl2 = [5, 6, 4, 3, 8, 1, 9, 4, 7]",
    large:
      "l1 = [8, 9, 7, 6, 5, 9, 9, 4, 3, 8, 7, 9, 6, 5, 8, 9]\nl2 = [7, 4, 8, 5, 9, 2, 6, 8, 7, 5, 4, 9, 8, 7, 6]",
    extra: [
      {
        label: "Nhớ liên hoàn (9999999999 + 1)",
        input: "l1 = [9, 9, 9, 9, 9, 9, 9, 9, 9, 9]\nl2 = [1]",
      },
    ],
  },

  "remove-nth-node-from-end-of-list": {
    standard: "head = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110]\nn = 4",
    large:
      "head = [3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43, 47, 51, 55, 59, 63, 67, 71]\nn = 6",
    extra: [
      {
        label: "Xoá nút đầu tiên (n = độ dài)",
        input: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nn = 10",
      },
    ],
  },

  "merge-two-sorted-lists": {
    standard: "list1 = [1, 4, 6, 9, 14, 18, 25]\nlist2 = [2, 3, 6, 11, 15, 20, 22]",
    large:
      "list1 = [1, 4, 7, 10, 14, 19, 22, 27, 33, 39, 45]\nlist2 = [2, 3, 8, 11, 14, 17, 25, 28, 31, 40, 48]",
    extra: [
      {
        label: "Một danh sách nhỏ hơn hẳn",
        input: "list1 = [1, 3, 5, 7, 9, 11]\nlist2 = [20, 22, 24, 26, 28, 30]",
      },
    ],
  },

  "merge-k-sorted-lists": {
    standard:
      "lists = [[1, 5, 11, 19, 27], [2, 6, 10, 18], [3, 8, 14, 21, 29], [4, 9, 15, 24]]",
    large:
      "lists = [[1, 7, 14, 21, 29, 36, 44], [2, 6, 15, 22, 31, 39], [3, 9, 12, 25, 33, 41, 48], [4, 10, 18, 24, 30, 38], [5, 11, 17, 26, 34, 45]]",
    extra: [
      {
        label: "Có danh sách rỗng và đơn lẻ",
        input: "lists = [[2, 8, 15, 23], [], [1, 9, 14], [7], [3, 6, 12, 19, 25]]",
      },
    ],
  },

  "swap-nodes-in-pairs": {
    standard: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]",
    large: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]",
    extra: [
      {
        label: "Độ dài chẵn (8 nút)",
        input: "head = [10, 20, 30, 40, 50, 60, 70, 80]",
      },
    ],
  },

  "reverse-nodes-in-k-group": {
    standard: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]\nk = 3",
    large: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]\nk = 4",
    extra: [
      {
        label: "Chia hết vừa khít (k = 4)",
        input: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]\nk = 4",
      },
    ],
  },

  "rotate-list": {
    standard: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nk = 13",
    large: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]\nk = 37",
    extra: [
      {
        label: "Xoay đúng bội số của n",
        input: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nk = 20",
      },
    ],
  },

  "remove-duplicates-from-sorted-list-ii": {
    standard: "head = [1, 1, 2, 3, 4, 4, 4, 5, 6, 7, 7, 8]",
    large: "head = [1, 2, 2, 3, 4, 4, 4, 5, 6, 6, 7, 8, 9, 9, 10, 11, 11, 11, 12]",
    extra: [
      {
        label: "Trùng lặp ở cả đầu và cuối",
        input: "head = [1, 1, 1, 2, 3, 3, 4, 5, 5, 5]",
      },
    ],
  },

  "remove-duplicates-from-sorted-list": {
    standard: "head = [1, 1, 2, 3, 3, 3, 4, 5, 5, 6, 7, 7, 8, 8, 9]",
    large: "head = [1, 1, 1, 2, 2, 3, 4, 4, 5, 5, 5, 6, 7, 7, 8, 9, 9, 9, 10, 10]",
    extra: [
      {
        label: "Toàn bộ giá trị giống nhau",
        input: "head = [7, 7, 7, 7, 7, 7, 7, 7, 7, 7]",
      },
    ],
  },

  "partition-list": {
    standard: "head = [6, 1, 8, 3, 2, 9, 4, 5, 2, 7, 1, 10, 3]\nx = 5",
    large: "head = [9, 2, 14, 5, 1, 11, 7, 3, 16, 4, 8, 2, 13, 6, 10, 1, 12, 5, 15]\nx = 7",
    extra: [
      {
        label: "Mọi phần tử đều ≥ x",
        input: "head = [5, 8, 6, 9, 7, 12, 5, 10, 11, 6]\nx = 5",
      },
    ],
  },

  "reverse-linked-list-ii": {
    standard: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]\nleft = 3\nright = 11",
    large:
      "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]\nleft = 3\nright = 17",
    extra: [
      {
        label: "Đảo từ nút đầu tiên (left = 1)",
        input: "head = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]\nleft = 1\nright = 7",
      },
    ],
  },

  "copy-list-with-random-pointer": {
    standard:
      "vals = [7, 13, 11, 10, 1, 4, 9, 15, 6, 2]\nrandom = [-1, 0, 7, 2, 0, 9, 6, 3, 1, 4]",
    large:
      "vals = [5, 12, 8, 19, 3, 14, 7, 21, 9, 16, 2, 11, 6, 18, 4, 10]\nrandom = [-1, 0, 11, 1, 15, 5, 2, 13, 0, 4, -1, 7, 9, 3, 12, 6]",
    extra: [
      {
        label: "Có nhiều nút tự trỏ chính mình",
        input: "vals = [10, 20, 30, 40, 50, 60, 70, 80]\nrandom = [0, 7, 2, 1, 4, -1, 6, 0]",
      },
    ],
  },

  "linked-list-cycle-ii": {
    standard: "head = [3, 8, 12, 5, 9, 14, 2, 7, 11, 4, 6]\npos = 4",
    large:
      "head = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34, 37, 40, 43, 46, 49, 52]\npos = 6",
    extra: [
      {
        label: "Không có chu trình",
        input: "head = [3, 8, 12, 5, 9, 14, 2, 7, 11, 4, 6]\npos = -1",
      },
    ],
  },

  "reorder-list": {
    standard: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]",
    large: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]",
    extra: [
      {
        label: "Độ dài lẻ (11 nút)",
        input: "head = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110]",
      },
    ],
  },

  "sort-list": {
    standard: "head = [14, -3, 9, 22, 5, -8, 17, 1, 11, 4, 19, 6]",
    large: "head = [25, -4, 18, 9, 31, 2, -11, 15, 7, 29, 0, 13, 22, -6, 19, 4, 27, 11, 8, 16]",
    extra: [
      {
        label: "Thứ tự giảm dần hoàn toàn",
        input: "head = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]",
      },
    ],
  },

  "intersection-of-two-linked-lists": {
    standard:
      "listA = [1, 4, 7, 10, 20, 25, 30, 35, 40]\nlistB = [2, 5, 8, 11, 14, 17, 20, 25, 30, 35, 40]\nskipA = 4\nskipB = 6",
    large:
      "listA = [3, 6, 9, 12, 15, 18, 50, 55, 60, 65, 70, 75, 80, 85]\nlistB = [1, 2, 4, 5, 7, 8, 10, 11, 13, 50, 55, 60, 65, 70, 75, 80, 85]\nskipA = 6\nskipB = 9",
    extra: [
      {
        label: "A là hậu tố của B (skipA = 0)",
        input:
          "listA = [20, 25, 30, 35, 40]\nlistB = [2, 5, 8, 11, 14, 20, 25, 30, 35, 40]\nskipA = 0\nskipB = 5",
      },
    ],
  },

  "remove-linked-list-elements": {
    standard: "head = [6, 6, 1, 2, 6, 3, 6, 6, 4, 5, 7, 6, 8, 6]\nval = 6",
    large: "head = [4, 1, 4, 4, 2, 5, 4, 7, 8, 4, 4, 3, 9, 4, 6, 10, 4, 11, 4, 4]\nval = 4",
    extra: [
      {
        label: "Xoá toàn bộ danh sách",
        input: "head = [5, 5, 5, 5, 5, 5, 5, 5, 5, 5]\nval = 5",
      },
    ],
  },

  "palindrome-linked-list": {
    standard: "head = [1, 4, 7, 2, 9, 5, 3, 3, 5, 9, 2, 7, 4, 1]",
    large: "head = [2, 5, 8, 1, 4, 9, 3, 7, 6, 0, 0, 6, 7, 3, 9, 4, 1, 8, 5, 2]",
    extra: [
      {
        label: "Lệch đối xứng ngay gần tâm",
        input: "head = [1, 4, 7, 2, 9, 5, 8, 9, 2, 7, 4, 1]",
      },
    ],
  },

  "odd-even-linked-list": {
    standard: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]",
    large: "head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]",
    extra: [
      {
        label: "Độ dài chẵn (12 nút)",
        input: "head = [10, 11, 20, 21, 30, 31, 40, 41, 50, 51, 60, 61]",
      },
    ],
  },

  "convert-binary-number-in-a-linked-list-to-integer": {
    standard: "head = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0]",
    large: "head = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1]",
    extra: [
      {
        label: "Toàn bit 1 (2^10 − 1)",
        input: "head = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]",
      },
    ],
  },
};
