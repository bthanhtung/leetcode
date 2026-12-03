/* Multi-scale simulation datasets for string visualizers (44 slugs). */
export default {
  "longest-palindromic-substring": {
    standard: 's = "abacdfgdcabakayakkabacaba"',
    large: 's = "xyabacabadcbefgrracecarrgfebcdabacabazyx"',
    extra: [
      { label: "Nhiều tâm đối xứng chẵn và lẻ", input: 's = "abbaacddcaabbazzz"' },
    ],
  },

  "zigzag-conversion": {
    standard: 's = "ALGORITHMVISUALIZATION"\nnumRows = 4',
    large: 's = "DATASTRUCTURESANDALGORITHMSINPRACTICE"\nnumRows = 5',
    extra: [
      { label: "Một hàng (không đổi)", input: 's = "LINEARSCANONLY"\nnumRows = 1' },
    ],
  },

  "string-to-integer-atoi": {
    standard: 's = "     -00018492037px99"',
    large: 's = "        +0000002147483640trailing_text"',
    extra: [
      { label: "Tràn 32-bit âm (chặn biên)", input: 's = "   -91283472332000"' },
    ],
  },

  "integer-to-roman": {
    standard: "num = 2879",
    large: "num = 3888",
    extra: [
      { label: "Tối đa 3999 (toàn cặp trừ)", input: "num = 3999" },
    ],
  },

  "roman-to-integer": {
    standard: 's = "MMMDCCCLXXXIV"',
    large: 's = "MMMDCCCLXXXVIII"',
    extra: [
      { label: "Nhiều cặp trừ liên tiếp (3949)", input: 's = "MMMCMXLIX"' },
    ],
  },

  "longest-common-prefix": {
    standard: 'strs = ["interstellar", "interstate", "interstellarship", "interstep", "interstage", "interstellarx"]',
    large: 'strs = ["microservice_auth_v1", "microservice_auth_v2", "microservice_auth_v3", "microservice_auth_admin", "microservice_auth_token", "microservice_auth_oauth", "microservice_auth_saml", "microservice_auth_jwt", "microservice_audit_log"]',
    extra: [
      { label: "Không có tiền tố chung", input: 'strs = ["algorithm", "binary", "compiler", "database", "encoder"]' },
    ],
  },

  "find-the-index-of-the-first-occurrence-in-a-string": {
    standard: 'haystack = "ababcabadababcabacadababcabab"\nneedle = "ababcabab"',
    large: 'haystack = "aabaabaacaabaabaaabaabaabacaabaabaaabaabaabaabaa"\nneedle = "aabaabaabaa"',
    extra: [
      { label: "Không khớp (nhảy lps nhiều lần)", input: 'haystack = "abababacabababacabababad"\nneedle = "abababae"' },
    ],
  },

  "count-and-say": {
    standard: "n = 9",
    large: "n = 13",
    extra: [
      { label: "Nhỏ (n = 6)", input: "n = 6" },
    ],
  },

  "multiply-strings": {
    standard: 'num1 = "987654"\nnum2 = "54321"',
    large: 'num1 = "987654321987"\nnum2 = "8765432198"',
    extra: [
      { label: "Nhớ dây chuyền toàn chữ số 9", input: 'num1 = "999999"\nnum2 = "99999"' },
    ],
  },

  "length-of-last-word": {
    standard: 's = "  modern distributed   internationalization     "',
    large: 's = "  algorithms   and   supercalifragilisticexpialidocious        "',
    extra: [
      { label: "Không có khoảng trắng thừa cuối", input: 's = "   find   electroencephalography"' },
    ],
  },

  "valid-number": {
    standard: 's = "+314159265.358979e-128"',
    large: 's = "-0009876543210.123456789012345E+2048"',
    extra: [
      { label: "Sai ở dấu chấm sau phần mũ", input: 's = "+1234567.8901e+12.5"' },
    ],
  },

  "add-binary": {
    standard: 'a = "101101110110111011"\nb = "1101110110111101"',
    large: 'a = "110111010111101101101110101111011011"\nb = "101110111010111011101101110101110111"',
    extra: [
      { label: "Nhớ dây chuyền toàn dãy bit 1", input: 'a = "1111111111111111"\nb = "1"' },
    ],
  },

  "add-strings": {
    standard: 'num1 = "987654321987654321"\nnum2 = "12345678987654329"',
    large: 'num1 = "998877665544332211998877665544332211"\nnum2 = "11223344556677889911223344556677889"',
    extra: [
      { label: "Nhớ tràn thêm 1 chữ số đầu", input: 'num1 = "9999999999999999"\nnum2 = "1"' },
    ],
  },

  "text-justification": {
    standard: 'words = ["Science", "is", "what", "we", "understand", "well", "enough", "to", "explain", "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do."]\nmaxWidth = 20',
    large: 'words = ["Clean", "algorithms", "turn", "complex", "problems", "into", "predictable", "steps", "that", "any", "engineer", "can", "trace,", "verify,", "measure,", "and", "improve", "when", "systems", "scale", "across", "thousands", "of", "servers", "serving", "millions", "of", "daily", "requests", "around", "the", "world."]\nmaxWidth = 24',
    extra: [
      { label: "Dòng chứa từ dài khít khung", input: 'words = ["Ack", "acknowledgement", "shall", "be", "implementation", "now"]\nmaxWidth = 16' },
    ],
  },

  "reverse-words-in-a-string": {
    standard: 's = "   the   quick  brown   fox jumps  over   the lazy  dog  near   the   calm  blue   river  "',
    large: 's = "  one   two  three   four five   six  seven   eight nine  ten   eleven  twelve  thirteen  fourteen  fifteen  sixteen  seventeen  eighteen  nineteen  twenty  twentyone  twentytwo  twentythree  twentyfour  "',
  },

  "excel-sheet-column-title": {
    standard: "columnNumber = 1234567890",
    large: "columnNumber = 850000000000000",
    extra: [
      { label: "Biên chia hết 26 (toàn chữ Z)", input: "columnNumber = 475254" },
    ],
  },

  "excel-sheet-column-number": {
    standard: 'columnTitle = "ALGORITHMS"',
    large: 'columnTitle = "COMPUTATION"',
    extra: [
      { label: "Giới hạn 32-bit (FXSHRXW)", input: 'columnTitle = "FXSHRXW"' },
    ],
  },

  "isomorphic-strings": {
    standard: 's = "abacabadabacabadxyzy"\nt = "pqprpqpdpqprpqpdmnon"',
    large: 's = "abcdefghijklmnopabcdqrstuvwxabcdyzabcd"\nt = "zyxwvutsrqponmlkzyxwjihgfedczyxwbazyxw"',
    extra: [
      { label: "Mâu thuẫn ánh xạ ở cuối chuỗi", input: 's = "abacabadabacabadxyzz"\nt = "pqprpqpdpqprpqpdmnon"' },
    ],
  },

  "word-pattern": {
    standard: 'pattern = "abacbdceafbcdeaf"\ns = "oak pine oak elm pine birch elm cedar oak ash pine elm birch cedar oak ash"',
    large: 'pattern = "abcdabefghijabcdabefghijklmnghij"\ns = "red blue green gold red blue cyan lime pink plum teal navy red blue green gold red blue cyan lime pink plum teal navy mint jade rust onyx pink plum teal navy"',
    extra: [
      { label: "Hai chữ khác cùng trỏ một từ", input: 'pattern = "abacbdceafbcdeag"\ns = "oak pine oak elm pine birch elm cedar oak ash pine elm birch cedar oak ash"' },
    ],
  },

  "shortest-palindrome": {
    standard: 's = "abacabadcxyzmn"',
    large: 's = "racecarabacabaracecarxyz12345"',
    extra: [
      { label: "Đã đối xứng sẵn", input: 's = "abacabadabacaba"' },
    ],
  },

  "valid-anagram": {
    standard: 's = "algorithmspractice"\nt = "citcarpmshtiroglae"',
    large: 's = "datastructuresandalgorithmsinaction"\nt = "noitcanismhtirogladnaserutcurtsatad"',
    extra: [
      { label: "Lệch đúng một ký tự cuối", input: 's = "algorithmspractice"\nt = "citcarpmshtiroglaz"' },
    ],
  },

  "ransom-note": {
    standard: 'ransomNote = "binarysearchtree"\nmagazine = "aabbccddeeeeffgghhiinnrrrsstttuvwy"',
    large: 'ransomNote = "dynamicprogrammingandgraphalgorithms"\nmagazine = "aaaaabbbcccddddeeeeffffgggghhhiiiikllmmmmnnnnnnooooopppqrrrrrssssttttuuvwy"',
    extra: [
      { label: "Thiếu đúng 1 chữ ở cuối", input: 'ransomNote = "binarysearchtreez"\nmagazine = "aabbccddeeeeffgghhiinnrrrsstttuvwy"' },
    ],
  },

  "first-unique-character-in-a-string": {
    standard: 's = "abacbdcefgdfehigjhklmnba"',
    large: 's = "aabbccddeeffgghhiijjkkllmmnnooppqqrrssttuuvwxwwxxyyzz"',
    extra: [
      { label: "Mọi ký tự đều lặp (-1)", input: 's = "abacbdcefgdfehigjhkijgklmlkn"' },
    ],
  },

  "find-the-difference": {
    standard: 's = "datastructures"\nt = "esrtucqtsaatdur"',
    large: 's = "algorithmsanddatastructures"\nt = "serutcurtsatadzdnasmhtirogla"',
  },

  "is-subsequence": {
    standard: 's = "algoritm"\nt = "axylbzgcoqprwivktjmnu"',
    large: 's = "datastructure"\nt = "dxaytzabcsxtrquvcctuwryeopzdtasxtructzure"',
    extra: [
      { label: "Thiếu ký tự cuối (false)", input: 's = "algoritmx"\nt = "axylbzgcoqprwivktjmnu"' },
    ],
  },

  "convert-a-number-to-hexadecimal": {
    standard: "num = 305419896",
    large: "num = -559038737",
    extra: [
      { label: "Số âm -1 (bù hai ffffffff)", input: "num = -1" },
    ],
  },

  "longest-palindrome": {
    standard: 's = "aaabbBBccCCddDDeeEEffFFggGGh"',
    large: 's = "aaaBBBcccDDDeeeFFFgggHHHiiiJJJkkkLLLmmmNNNnnnOOOpppQQQrrrSSStttUUUvvvWWWxxxYYYzzz"',
    extra: [
      { label: "Mọi tần suất đều chẵn", input: 's = "aabbccddeeffgghhiijj"' },
    ],
  },

  "fizz-buzz": {
    standard: "n = 30",
    large: "n = 60",
  },

  "number-of-segments-in-a-string": {
    standard: 's = "  Algorithms,  data-structures, graphs,  trees,  heaps,  tries,  stacks, queues,  hashes,  strings,  dp,  greedy,  math,  bits!  "',
    large: 's = "one two  three   four five six  seven eight  nine ten eleven  twelve thirteen fourteen  fifteen sixteen seventeen eighteen nineteen twenty  twenty-one twenty-two twenty-three twenty-four twenty-five twenty-six twenty-seven twenty-eight"',
    extra: [
      { label: "Toàn khoảng trắng (0 đoạn)", input: 's = "          "' },
    ],
  },

  "repeated-substring-pattern": {
    standard: 's = "abacdabacdabacdabacd"',
    large: 's = "abacdaabacdaabacdaabacdaabacdaabacdaabacda"',
    extra: [
      { label: "Gần lặp nhưng hỏng ở cuối", input: 's = "abacdabacdabacdabace"' },
    ],
  },

  "keyboard-row": {
    standard: 'words = ["Typewriter", "Algorithm", "Alaska", "Proprietor", "Database", "Salads", "Repertoire", "Flask", "Binary", "Perpetuity", "Gaffs", "Quantum", "Dash", "Twitter", "Glad", "Compiler"]',
    large: 'words = ["Typewriter", "Algorithm", "Alaska", "Proprietor", "Database", "Salads", "Repertoire", "Flask", "Binary", "Perpetuity", "Gaffs", "Quantum", "Dash", "Twitter", "Glad", "Compiler", "Pottery", "Hash", "Queue", "Power", "Alfalfa", "Graph", "Poetry", "Hall", "Stack", "Rupture", "Salsa", "Cache", "Quiet", "Flags"]',
  },

  "detect-capital": {
    standard: 'word = "InterContinental"',
    large: 'word = "MICROSERVICESARCHITECTURE"',
    extra: [
      { label: "Chỉ viết hoa chữ cái đầu", input: 'word = "Antigravity"' },
    ],
  },

  "reverse-words-in-a-string-iii": {
    standard: 's = "Let us trace every single word reversal step by step"',
    large: 's = "Clean code reads like well written prose and helps every software engineer debug complex production systems faster every single day"',
  },

  "palindromic-substrings": {
    standard: 's = "abacaba_racecar_abba"',
    large: 's = "abacabadabacaba_level_noon_radar_kayak"',
    extra: [
      { label: "Toàn ký tự giống nhau (78 chuỗi)", input: 's = "aaaaaaaaaaaa"' },
    ],
  },

  "robot-return-to-origin": {
    standard: 'moves = "UURRDLURDDLLUURRDDLLUD"',
    large: 'moves = "UUURRRDDLLURRDDLLUUURRRDDDLLLURRDLUURDDLLUDL"',
    extra: [
      { label: "Không quay về gốc (false)", input: 'moves = "UURRUDRLUURRDLULUR"' },
    ],
  },

  "valid-palindrome-ii": {
    standard: 's = "klmnopqrababxyxbababrqponmlk"',
    large: 's = "abcdefghijklabababxzyzxbababablkjihgfedcba"',
    extra: [
      { label: "Cần xoá hơn 1 ký tự (false)", input: 's = "abcdefg_xyzw_gfedcba"' },
    ],
  },

  "jewels-and-stones": {
    standard: 'jewels = "aAeEiI"\nstones = "aAbBcCdDeEfFgGhHiIjJaAeE"',
    large: 'jewels = "aAbBzZ09"\nstones = "aAbBcCdDeEfFgGhHiIjJkKlLmMnNoOpPqQrRsStTuUvVwWxXyYzZ0129"',
  },

  "backspace-string-compare": {
    standard: 's = "ab#cd#efg#hi#jk#lm#no#pq#rs#tu#vw#xy#z"\nt = "q#acab##ex#fhab##jx#lnab##px#rtab##vx#xzab##"',
    large: 's = "ab#cd#ef#gh#ij#kl#mn#op#qr#st#uv#wx#yz#12#34#56#78#90#ab#cd#"\nt = "q#acab##ex#giab##kx#moab##qx#suab##wx#y1ab##3x#57ab##9x#acab##"',
    extra: [
      { label: "Xoá sạch thành chuỗi rỗng", input: 's = "abc###de##f#"\nt = "xyz####12##"' },
    ],
  },

  "defanging-an-ip-address": {
    standard: 'address = "192.168.100.254"',
    large: 'address = "255.255.255.255"',
    extra: [
      { label: "Địa chỉ loopback", input: 'address = "127.0.0.1"' },
    ],
  },

  "string-matching-in-an-array": {
    standard: 'words = ["code", "leetcode", "super", "hero", "superhero", "mass", "as", "sub", "substring", "ring", "string", "algo"]',
    large: 'words = ["a", "ab", "abc", "bc", "code", "leetcode", "decode", "hero", "superhero", "super", "sub", "substring", "string", "ring", "tree", "subtree", "trie", "graph", "subgraph", "path"]',
  },

  "merge-strings-alternately": {
    standard: 'word1 = "ALGORITHMS"\nword2 = "datastructures12"',
    large: 'word1 = "DISTRIBUTEDSYSTEMS2026"\nword2 = "microservices_architecture_v2"',
  },

  "group-anagrams": {
    standard: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat", "tab", "listen", "silent", "enlist", "inlets", "tinsel", "evil", "vile", "live", "veil"]',
    large: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat", "tab", "listen", "silent", "enlist", "inlets", "tinsel", "evil", "vile", "live", "veil", "angel", "glean", "angle", "dusty", "study", "night", "thing", "rat", "tar", "art", "star", "arts", "rats", "tars"]',
  },

  "partition-labels": {
    standard: 's = "ababcbacadefegdehijhklijmnopom"',
    large: 's = "ababcbacadefegdehijhklijmnopomqrstsqruvwxvwxyzzy"',
    extra: [
      { label: "Gom thành 1 đoạn duy nhất", input: 's = "abcdefghijklmnoa"' },
    ],
  },

  "integer-to-english-words": {
    standard: "num = 1234567891",
    large: "num = 2147483647",
    extra: [
      { label: "Nhóm nghìn bằng 0 (1,000,019)", input: "num = 1000019" },
    ],
  },
};
