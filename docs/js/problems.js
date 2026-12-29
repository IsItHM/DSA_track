/* Problem list for the DSA tracker. Generated 2026-12-29.
   Sources: Apna College DSA sheet (190) + DP sheet (50), deduplicated and with broken links fixed;
   missing essentials; the rest of NeetCode 150. LeetCode titles/difficulties checked against current data.
   You can add your own problems from Settings in the app, or edit this file. Keep each id unique and stable:
   your progress is stored by id. */
window.DSA_DATA = {
 "version": "2026-12-29",
 "sections": [
  {
   "id": "arrays",
   "name": "Arrays & Hashing"
  },
  {
   "id": "two-pointers",
   "name": "Two Pointers"
  },
  {
   "id": "sliding-window",
   "name": "Sliding Window"
  },
  {
   "id": "matrix",
   "name": "Matrix"
  },
  {
   "id": "strings",
   "name": "Strings"
  },
  {
   "id": "binary-search",
   "name": "Binary Search"
  },
  {
   "id": "backtracking",
   "name": "Recursion & Backtracking"
  },
  {
   "id": "linked-list",
   "name": "Linked List"
  },
  {
   "id": "stack-queue",
   "name": "Stack & Queue"
  },
  {
   "id": "trees",
   "name": "Binary Trees"
  },
  {
   "id": "bst",
   "name": "Binary Search Trees"
  },
  {
   "id": "heap",
   "name": "Heap / Priority Queue"
  },
  {
   "id": "tries",
   "name": "Tries"
  },
  {
   "id": "graphs",
   "name": "Graphs"
  },
  {
   "id": "adv-graphs",
   "name": "Advanced Graphs"
  },
  {
   "id": "dp-1d",
   "name": "1D DP"
  },
  {
   "id": "dp-knapsack",
   "name": "Knapsack DP"
  },
  {
   "id": "dp-strings",
   "name": "String & Subsequence DP"
  },
  {
   "id": "dp-grid",
   "name": "Grid DP"
  },
  {
   "id": "dp-interval",
   "name": "Interval DP"
  },
  {
   "id": "dp-stocks",
   "name": "Stock DP (State Machine)"
  },
  {
   "id": "dp-misc",
   "name": "Tree, Bitmask & Other DP"
  },
  {
   "id": "greedy",
   "name": "Greedy"
  },
  {
   "id": "intervals",
   "name": "Intervals"
  },
  {
   "id": "math-bits",
   "name": "Math & Bit Manipulation"
  }
 ],
 "patterns": {
  "Hashing": "Arrays & Hashing",
  "Prefix Sum": "Arrays & Hashing",
  "Sorting": "Arrays & Hashing",
  "Simulation": "Arrays & Hashing",
  "Two Pointers": "Pointers & Windows",
  "Fast & Slow Pointers": "Pointers & Windows",
  "Sliding Window": "Pointers & Windows",
  "Matrix": "Matrix",
  "String Matching": "Strings",
  "Binary Search": "Binary Search",
  "Binary Search on Answer": "Binary Search",
  "Backtracking": "Backtracking",
  "Linked List": "Linked List",
  "Stack": "Stack",
  "Monotonic Stack/Queue": "Stack",
  "Design": "Design",
  "Tree DFS": "Trees",
  "Tree BFS": "Trees",
  "BST": "Trees",
  "Heap / Top-K": "Heap",
  "Two Heaps": "Heap",
  "K-way Merge": "Heap",
  "Trie": "Trie",
  "Graph BFS/DFS": "Graphs",
  "Topological Sort": "Graphs",
  "Union-Find": "Graphs",
  "Shortest Path": "Graphs",
  "MST": "Graphs",
  "1D DP": "Dynamic Programming",
  "Knapsack DP": "Dynamic Programming",
  "String DP": "Dynamic Programming",
  "Grid DP": "Dynamic Programming",
  "Interval DP": "Dynamic Programming",
  "State-machine DP": "Dynamic Programming",
  "Other DP": "Dynamic Programming",
  "Greedy": "Greedy",
  "Intervals": "Intervals",
  "Bit Manipulation": "Math & Bits",
  "Math": "Math & Bits"
 },
 "problems": [
  {
   "id": "lc:majority-element",
   "title": "Majority Element",
   "diff": "Easy",
   "num": 169,
   "url": "https://leetcode.com/problems/majority-element/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "arrays",
   "pat": "Hashing",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 1: Array (Part 1)",
     "o": 105,
     "a": "Majority Element"
    }
   ]
  },
  {
   "id": "lc:maximum-subarray",
   "title": "Maximum Subarray",
   "diff": "Medium",
   "num": 53,
   "url": "https://leetcode.com/problems/maximum-subarray/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Greedy",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 2: Array (Part 2)",
     "o": 201,
     "a": "Kadane's Algorithm"
    }
   ],
   "note": "Kadane's algorithm."
  },
  {
   "id": "lc:product-of-array-except-self",
   "title": "Product of Array Except Self",
   "diff": "Medium",
   "num": 238,
   "url": "https://leetcode.com/problems/product-of-array-except-self/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Prefix Sum",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 3: Array (Part 3)",
     "o": 303,
     "a": "Product of array except self"
    }
   ]
  },
  {
   "id": "lc:next-permutation",
   "title": "Next Permutation",
   "diff": "Medium",
   "num": 31,
   "url": "https://leetcode.com/problems/next-permutation/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "arrays",
   "pat": "Simulation",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 3: Array (Part 3)",
     "o": 302,
     "a": "Next permutation"
    }
   ]
  },
  {
   "id": "lc:subarray-sum-equals-k",
   "title": "Subarray Sum Equals K",
   "diff": "Medium",
   "num": 560,
   "url": "https://leetcode.com/problems/subarray-sum-equals-k/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "arrays",
   "pat": "Prefix Sum",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 4: Array (Part 4)",
     "o": 402,
     "a": "Subarray sum equals k"
    }
   ]
  },
  {
   "id": "lc:find-the-duplicate-number",
   "title": "Find the Duplicate Number",
   "diff": "Medium",
   "num": 287,
   "url": "https://leetcode.com/problems/find-the-duplicate-number/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Fast & Slow Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 4: Array (Part 4)",
     "o": 403,
     "a": "Find Duplicate"
    }
   ],
   "note": "Floyd's cycle detection on indices."
  },
  {
   "id": "hr:ctci-merge-sort",
   "title": "Merge Sort: Counting Inversions",
   "diff": "Hard",
   "url": "https://www.hackerrank.com/challenges/ctci-merge-sort/problem",
   "site": "HackerRank",
   "nc150": false,
   "sec": "arrays",
   "pat": "Sorting",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 4: Array (Part 4)",
     "o": 404,
     "a": "Count Inversions"
    }
   ]
  },
  {
   "id": "lc:reverse-pairs",
   "title": "Reverse Pairs",
   "diff": "Hard",
   "num": 493,
   "url": "https://leetcode.com/problems/reverse-pairs/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "arrays",
   "pat": "Sorting",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 5: Array (Part 5)",
     "o": 504,
     "a": "Reverse Pairs"
    }
   ]
  },
  {
   "id": "lc:sort-an-array",
   "title": "Sort an Array",
   "diff": "Medium",
   "num": 912,
   "url": "https://leetcode.com/problems/sort-an-array/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "arrays",
   "pat": "Sorting",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 10: Recursion & Backtracking",
     "o": 1001,
     "a": "Merge Sort"
    },
    {
     "s": "Apna DSA",
     "g": "Day 23: Heaps",
     "o": 2301,
     "a": "Heap Sort"
    }
   ],
   "note": "Implement merge sort, then heap sort. Apna lists both and links this problem for each."
  },
  {
   "id": "lc:valid-anagram",
   "title": "Valid Anagram",
   "diff": "Easy",
   "num": 242,
   "url": "https://leetcode.com/problems/valid-anagram/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Hashing",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 6: Strings (Part 1)",
     "o": 602,
     "a": "Valid Anagram"
    }
   ]
  },
  {
   "id": "lc:group-anagrams",
   "title": "Group Anagrams",
   "diff": "Medium",
   "num": 49,
   "url": "https://leetcode.com/problems/group-anagrams/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Hashing",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 7: Strings (Part 2)",
     "o": 701,
     "a": "Group Anagrams"
    }
   ]
  },
  {
   "id": "lc:first-unique-character-in-a-string",
   "title": "First Unique Character in a String",
   "diff": "Easy",
   "num": 387,
   "url": "https://leetcode.com/problems/first-unique-character-in-a-string/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "arrays",
   "pat": "Hashing",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 13: Stacks & Queues (Part 1)",
     "o": 1305,
     "a": "1st Non Repeating in Stream"
    }
   ],
   "note": "Apna's title is the stream version (first non-repeating character in a stream, solved with a queue). Its link goes to this simpler problem."
  },
  {
   "id": "lc:two-sum",
   "title": "Two Sum",
   "diff": "Easy",
   "num": 1,
   "url": "https://leetcode.com/problems/two-sum/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Hashing",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9001
    }
   ]
  },
  {
   "id": "lc:longest-consecutive-sequence",
   "title": "Longest Consecutive Sequence",
   "diff": "Medium",
   "num": 128,
   "url": "https://leetcode.com/problems/longest-consecutive-sequence/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Hashing",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9002
    }
   ]
  },
  {
   "id": "lc:contains-duplicate",
   "title": "Contains Duplicate",
   "diff": "Easy",
   "num": 217,
   "url": "https://leetcode.com/problems/contains-duplicate/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Hashing",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9501
    }
   ]
  },
  {
   "id": "lc:valid-sudoku",
   "title": "Valid Sudoku",
   "diff": "Medium",
   "num": 36,
   "url": "https://leetcode.com/problems/valid-sudoku/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Hashing",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9502
    }
   ]
  },
  {
   "id": "lc:encode-and-decode-strings",
   "title": "Encode and Decode Strings 🔒",
   "diff": "Medium",
   "num": 271,
   "url": "https://www.lintcode.com/problem/659/",
   "alt": {
    "label": "LeetCode (Premium)",
    "url": "https://leetcode.com/problems/encode-and-decode-strings/"
   },
   "site": "LintCode",
   "nc150": true,
   "sec": "arrays",
   "pat": "Design",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9503
    }
   ]
  },
  {
   "id": "lc:merge-sorted-array",
   "title": "Merge Sorted Array",
   "diff": "Easy",
   "num": 88,
   "url": "https://leetcode.com/problems/merge-sorted-array/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 1: Array (Part 1)",
     "o": 101,
     "a": "Merge 2 Sorted Arrays"
    }
   ]
  },
  {
   "id": "lc:sort-colors",
   "title": "Sort Colors",
   "diff": "Medium",
   "num": 75,
   "url": "https://leetcode.com/problems/sort-colors/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 2: Array (Part 2)",
     "o": 202,
     "a": "Sort array of 0s, 1s & 2s"
    }
   ],
   "note": "Dutch national flag."
  },
  {
   "id": "lc:3sum",
   "title": "3Sum",
   "diff": "Medium",
   "num": 15,
   "url": "https://leetcode.com/problems/3sum/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 2: Array (Part 2)",
     "o": 204,
     "a": "3Sum"
    }
   ]
  },
  {
   "id": "lc:4sum",
   "title": "4Sum",
   "diff": "Medium",
   "num": 18,
   "url": "https://leetcode.com/problems/4sum/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 2: Array (Part 2)",
     "o": 203,
     "a": "4Sum"
    }
   ]
  },
  {
   "id": "lc:container-with-most-water",
   "title": "Container With Most Water",
   "diff": "Medium",
   "num": 11,
   "url": "https://leetcode.com/problems/container-with-most-water/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 2: Array (Part 2)",
     "o": 205,
     "a": "Container with most water"
    }
   ]
  },
  {
   "id": "lc:trapping-rain-water",
   "title": "Trapping Rain Water",
   "diff": "Hard",
   "num": 42,
   "url": "https://leetcode.com/problems/trapping-rain-water/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 5: Array (Part 5)",
     "o": 501,
     "a": "Trapping Rainwater"
    }
   ]
  },
  {
   "id": "lc:valid-palindrome",
   "title": "Valid Palindrome",
   "diff": "Easy",
   "num": 125,
   "url": "https://leetcode.com/problems/valid-palindrome/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 6: Strings (Part 1)",
     "o": 601,
     "a": "Valid Palindrome"
    }
   ]
  },
  {
   "id": "lc:two-sum-ii-input-array-is-sorted",
   "title": "Two Sum II - Input Array Is Sorted",
   "diff": "Medium",
   "num": 167,
   "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9504
    }
   ]
  },
  {
   "id": "lc:watering-plants-ii",
   "title": "Watering Plants II",
   "diff": "Medium",
   "num": 2105,
   "url": "https://leetcode.com/problems/watering-plants-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "two-pointers",
   "pat": "Two Pointers",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 34: Miscellaneous",
     "o": 3405,
     "a": "Watering Plants II"
    }
   ]
  },
  {
   "id": "lc:best-time-to-buy-and-sell-stock",
   "title": "Best Time to Buy and Sell Stock",
   "diff": "Easy",
   "num": 121,
   "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "sliding-window",
   "pat": "Sliding Window",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 1: Array (Part 1)",
     "o": 103,
     "a": "Stock Buy & Sell"
    },
    {
     "s": "Apna DSA",
     "g": "Day 29: DP (Part 1)",
     "o": 2903,
     "a": "Buy & Sell Stocks I"
    }
   ],
   "note": "Apna lists this twice (Day 1 and Day 29)."
  },
  {
   "id": "lc:longest-substring-without-repeating-characters",
   "title": "Longest Substring Without Repeating Characters",
   "diff": "Medium",
   "num": 3,
   "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "sliding-window",
   "pat": "Sliding Window",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 3: Array (Part 3)",
     "o": 305,
     "a": "Longest substring without repeating"
    }
   ]
  },
  {
   "id": "lc:permutation-in-string",
   "title": "Permutation in String",
   "diff": "Medium",
   "num": 567,
   "url": "https://leetcode.com/problems/permutation-in-string/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "sliding-window",
   "pat": "Sliding Window",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 6: Strings (Part 1)",
     "o": 606,
     "a": "Permutation in String"
    }
   ]
  },
  {
   "id": "lc:minimum-window-substring",
   "title": "Minimum Window Substring",
   "diff": "Hard",
   "num": 76,
   "url": "https://leetcode.com/problems/minimum-window-substring/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "sliding-window",
   "pat": "Sliding Window",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 7: Strings (Part 2)",
     "o": 702,
     "a": "Minimum Window Substring"
    }
   ]
  },
  {
   "id": "lc:sliding-window-maximum",
   "title": "Sliding Window Maximum",
   "diff": "Hard",
   "num": 239,
   "url": "https://leetcode.com/problems/sliding-window-maximum/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "sliding-window",
   "pat": "Monotonic Stack/Queue",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 5: Array (Part 5)",
     "o": 502,
     "a": "Sliding Window Maximum"
    }
   ],
   "note": "Monotonic deque."
  },
  {
   "id": "lc:longest-repeating-character-replacement",
   "title": "Longest Repeating Character Replacement",
   "diff": "Medium",
   "num": 424,
   "url": "https://leetcode.com/problems/longest-repeating-character-replacement/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "sliding-window",
   "pat": "Sliding Window",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9505
    }
   ]
  },
  {
   "id": "lc:set-matrix-zeroes",
   "title": "Set Matrix Zeroes",
   "diff": "Medium",
   "num": 73,
   "url": "https://leetcode.com/problems/set-matrix-zeroes/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "matrix",
   "pat": "Matrix",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 3: Array (Part 3)",
     "o": 301,
     "a": "Set matrix zeroes"
    }
   ]
  },
  {
   "id": "lc:spiral-matrix",
   "title": "Spiral Matrix",
   "diff": "Medium",
   "num": 54,
   "url": "https://leetcode.com/problems/spiral-matrix/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "matrix",
   "pat": "Matrix",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 4: Array (Part 4)",
     "o": 401,
     "a": "Spiral Matrix"
    }
   ]
  },
  {
   "id": "lc:search-a-2d-matrix-ii",
   "title": "Search a 2D Matrix II",
   "diff": "Medium",
   "num": 240,
   "url": "https://leetcode.com/problems/search-a-2d-matrix-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "matrix",
   "pat": "Matrix",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 4: Array (Part 4)",
     "o": 405,
     "a": "Search in Sorted matrix II"
    }
   ],
   "note": "Staircase search from a corner."
  },
  {
   "id": "lc:rotate-image",
   "title": "Rotate Image",
   "diff": "Medium",
   "num": 48,
   "url": "https://leetcode.com/problems/rotate-image/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "matrix",
   "pat": "Matrix",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9506
    }
   ]
  },
  {
   "id": "lc:string-compression",
   "title": "String Compression",
   "diff": "Medium",
   "num": 443,
   "url": "https://leetcode.com/problems/string-compression/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "strings",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 6: Strings (Part 1)",
     "o": 603,
     "a": "String Compression"
    }
   ]
  },
  {
   "id": "lc:reverse-words-in-a-string",
   "title": "Reverse Words in a String",
   "diff": "Medium",
   "num": 151,
   "url": "https://leetcode.com/problems/reverse-words-in-a-string/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "strings",
   "pat": "Two Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 6: Strings (Part 1)",
     "o": 604,
     "a": "Reverse Words in String"
    },
    {
     "s": "Apna DSA",
     "g": "Day 7: Strings (Part 2)",
     "o": 706,
     "a": "Reverse Words in String"
    }
   ],
   "note": "Apna lists this twice (Day 6 and Day 7)."
  },
  {
   "id": "lc:remove-all-occurrences-of-a-substring",
   "title": "Remove All Occurrences of a Substring",
   "diff": "Medium",
   "num": 1910,
   "url": "https://leetcode.com/problems/remove-all-occurrences-of-a-substring/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "strings",
   "pat": "Stack",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 6: Strings (Part 1)",
     "o": 605,
     "a": "Remove All Occurrences"
    }
   ]
  },
  {
   "id": "lc:longest-common-prefix",
   "title": "Longest Common Prefix",
   "diff": "Easy",
   "num": 14,
   "url": "https://leetcode.com/problems/longest-common-prefix/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "strings",
   "pat": "Simulation",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 7: Strings (Part 2)",
     "o": 703,
     "a": "Longest Common Prefix"
    },
    {
     "s": "Apna DSA",
     "g": "Day 24: Tries",
     "o": 2405,
     "a": "Longest Common Prefix"
    }
   ],
   "note": "Apna lists this twice (Strings day and Tries day). Try a trie solution on the second pass."
  },
  {
   "id": "lc:longest-happy-prefix",
   "title": "Longest Happy Prefix",
   "diff": "Hard",
   "num": 1392,
   "url": "https://leetcode.com/problems/longest-happy-prefix/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "strings",
   "pat": "String Matching",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 7: Strings (Part 2)",
     "o": 704,
     "a": "KMP Algorithm"
    }
   ],
   "note": "KMP practice: build the LPS (prefix-function) array."
  },
  {
   "id": "lc:find-the-index-of-the-first-occurrence-in-a-string",
   "title": "Find the Index of the First Occurrence in a String",
   "diff": "Easy",
   "num": 28,
   "url": "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "strings",
   "pat": "String Matching",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 7: Strings (Part 2)",
     "o": 705,
     "a": "Robin-Karp Algorithm"
    }
   ],
   "note": "Solve it with a Rabin-Karp rolling hash. Apna had no link for this one."
  },
  {
   "id": "lc:search-a-2d-matrix",
   "title": "Search a 2D Matrix",
   "diff": "Medium",
   "num": 74,
   "url": "https://leetcode.com/problems/search-a-2d-matrix/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "binary-search",
   "pat": "Binary Search",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 2: Array (Part 2)",
     "o": 206,
     "a": "Search in 2d matrix"
    }
   ]
  },
  {
   "id": "lc:magnetic-force-between-two-balls",
   "title": "Magnetic Force Between Two Balls",
   "diff": "Medium",
   "num": 1552,
   "url": "https://leetcode.com/problems/magnetic-force-between-two-balls/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "binary-search",
   "pat": "Binary Search on Answer",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 8: Binary Search",
     "o": 801,
     "a": "Aggressive Cows"
    }
   ],
   "note": "Same problem as Aggressive Cows (Apna linked SPOJ AGGRCOW)."
  },
  {
   "id": "lc:peak-index-in-a-mountain-array",
   "title": "Peak Index in a Mountain Array",
   "diff": "Medium",
   "num": 852,
   "url": "https://leetcode.com/problems/peak-index-in-a-mountain-array/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "binary-search",
   "pat": "Binary Search",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 8: Binary Search",
     "o": 802,
     "a": "Peak Index in Mountain Array"
    }
   ]
  },
  {
   "id": "lc:search-in-rotated-sorted-array",
   "title": "Search in Rotated Sorted Array",
   "diff": "Medium",
   "num": 33,
   "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "binary-search",
   "pat": "Binary Search",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 8: Binary Search",
     "o": 803,
     "a": "Search in Rotated Sorted Array"
    }
   ]
  },
  {
   "id": "lc:single-element-in-a-sorted-array",
   "title": "Single Element in a Sorted Array",
   "diff": "Medium",
   "num": 540,
   "url": "https://leetcode.com/problems/single-element-in-a-sorted-array/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "binary-search",
   "pat": "Binary Search",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 8: Binary Search",
     "o": 804,
     "a": "Single Element in Sorted Array"
    }
   ]
  },
  {
   "id": "lc:minimized-maximum-of-products-distributed-to-any-store",
   "title": "Minimized Maximum of Products Distributed to Any Store",
   "diff": "Medium",
   "num": 2064,
   "url": "https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "binary-search",
   "pat": "Binary Search on Answer",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 8: Binary Search",
     "o": 805,
     "a": "Allocate Minimum Pages"
    }
   ],
   "note": "Apna's title is Allocate Minimum Pages; its link goes here (same binary-search-on-answer idea). The exact Allocate Pages problem is Split Array Largest Sum."
  },
  {
   "id": "lc:split-array-largest-sum",
   "title": "Split Array Largest Sum",
   "diff": "Hard",
   "num": 410,
   "url": "https://leetcode.com/problems/split-array-largest-sum/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "binary-search",
   "pat": "Binary Search on Answer",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 8: Binary Search",
     "o": 806,
     "a": "Painter's Partition"
    }
   ],
   "note": "Same problem as Painter's Partition and Allocate Minimum Pages (Apna linked HackerEarth)."
  },
  {
   "id": "lc:median-of-two-sorted-arrays",
   "title": "Median of Two Sorted Arrays",
   "diff": "Hard",
   "num": 4,
   "url": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "binary-search",
   "pat": "Binary Search",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 8: Binary Search",
     "o": 807,
     "a": "Median of 2 Sorted Arrays"
    }
   ]
  },
  {
   "id": "lc:binary-search",
   "title": "Binary Search",
   "diff": "Easy",
   "num": 704,
   "url": "https://leetcode.com/problems/binary-search/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "binary-search",
   "pat": "Binary Search",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9507
    }
   ]
  },
  {
   "id": "lc:koko-eating-bananas",
   "title": "Koko Eating Bananas",
   "diff": "Medium",
   "num": 875,
   "url": "https://leetcode.com/problems/koko-eating-bananas/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "binary-search",
   "pat": "Binary Search on Answer",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9508
    }
   ]
  },
  {
   "id": "lc:find-minimum-in-rotated-sorted-array",
   "title": "Find Minimum in Rotated Sorted Array",
   "diff": "Medium",
   "num": 153,
   "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "binary-search",
   "pat": "Binary Search",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9509
    }
   ]
  },
  {
   "id": "lc:time-based-key-value-store",
   "title": "Time Based Key-Value Store",
   "diff": "Medium",
   "num": 981,
   "url": "https://leetcode.com/problems/time-based-key-value-store/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "binary-search",
   "pat": "Binary Search",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9510
    }
   ]
  },
  {
   "id": "lc:subsets",
   "title": "Subsets",
   "diff": "Medium",
   "num": 78,
   "url": "https://leetcode.com/problems/subsets/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 34: Miscellaneous",
     "o": 3401,
     "a": "Power Set"
    }
   ]
  },
  {
   "id": "lc:subsets-ii",
   "title": "Subsets II",
   "diff": "Medium",
   "num": 90,
   "url": "https://leetcode.com/problems/subsets-ii/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 10: Recursion & Backtracking",
     "o": 1003,
     "a": "Subsets II"
    }
   ]
  },
  {
   "id": "lc:combination-sum",
   "title": "Combination Sum",
   "diff": "Medium",
   "num": 39,
   "url": "https://leetcode.com/problems/combination-sum/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 9: Recursion & Backtracking",
     "o": 903,
     "a": "Combination Sum I"
    }
   ]
  },
  {
   "id": "lc:combination-sum-ii",
   "title": "Combination Sum II",
   "diff": "Medium",
   "num": 40,
   "url": "https://leetcode.com/problems/combination-sum-ii/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 9: Recursion & Backtracking",
     "o": 904,
     "a": "Combination Sum II"
    }
   ]
  },
  {
   "id": "lc:palindrome-partitioning",
   "title": "Palindrome Partitioning",
   "diff": "Medium",
   "num": 131,
   "url": "https://leetcode.com/problems/palindrome-partitioning/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 9: Recursion & Backtracking",
     "o": 902,
     "a": "Palindrome Partitioning"
    }
   ]
  },
  {
   "id": "gfg:rat-in-a-maze-problem",
   "title": "Rat in a Maze",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
   "site": "GFG",
   "nc150": false,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 10: Recursion & Backtracking",
     "o": 1004,
     "a": "Rat in a Maze"
    }
   ]
  },
  {
   "id": "lc:n-queens",
   "title": "N-Queens",
   "diff": "Hard",
   "num": 51,
   "url": "https://leetcode.com/problems/n-queens/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 9: Recursion & Backtracking",
     "o": 901,
     "a": "N Queens"
    }
   ]
  },
  {
   "id": "lc:sudoku-solver",
   "title": "Sudoku Solver",
   "diff": "Hard",
   "num": 37,
   "url": "https://leetcode.com/problems/sudoku-solver/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 9: Recursion & Backtracking",
     "o": 905,
     "a": "Sudoku Solver"
    }
   ]
  },
  {
   "id": "lc:generate-parentheses",
   "title": "Generate Parentheses",
   "diff": "Medium",
   "num": 22,
   "url": "https://leetcode.com/problems/generate-parentheses/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Catalan",
     "o": 4301,
     "a": "Generate Parentheses"
    }
   ],
   "note": "The count is a Catalan number, but solve it with backtracking."
  },
  {
   "id": "lc:permutations",
   "title": "Permutations",
   "diff": "Medium",
   "num": 46,
   "url": "https://leetcode.com/problems/permutations/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9003
    }
   ]
  },
  {
   "id": "lc:word-search",
   "title": "Word Search",
   "diff": "Medium",
   "num": 79,
   "url": "https://leetcode.com/problems/word-search/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9004
    }
   ]
  },
  {
   "id": "lc:check-knight-tour-configuration",
   "title": "Check Knight Tour Configuration",
   "diff": "Medium",
   "num": 2596,
   "url": "https://leetcode.com/problems/check-knight-tour-configuration/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "backtracking",
   "pat": "Simulation",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 10: Recursion & Backtracking",
     "o": 1002,
     "a": "Knights Tour"
    }
   ],
   "note": "Apna's title is Knight's Tour (backtracking). This LeetCode problem only checks a given tour; the backtracking version isn't on LeetCode."
  },
  {
   "id": "lc:letter-combinations-of-a-phone-number",
   "title": "Letter Combinations of a Phone Number",
   "diff": "Medium",
   "num": 17,
   "url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "backtracking",
   "pat": "Backtracking",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9511
    }
   ]
  },
  {
   "id": "lc:middle-of-the-linked-list",
   "title": "Middle of the Linked List",
   "diff": "Easy",
   "num": 876,
   "url": "https://leetcode.com/problems/middle-of-the-linked-list/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "linked-list",
   "pat": "Fast & Slow Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 11: Linked List (Part 1)",
     "o": 1101,
     "a": "Middle of a Linked List"
    }
   ]
  },
  {
   "id": "lc:reverse-linked-list",
   "title": "Reverse Linked List",
   "diff": "Easy",
   "num": 206,
   "url": "https://leetcode.com/problems/reverse-linked-list/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 11: Linked List (Part 1)",
     "o": 1102,
     "a": "Reverse Linked List"
    }
   ]
  },
  {
   "id": "lc:linked-list-cycle",
   "title": "Linked List Cycle",
   "diff": "Easy",
   "num": 141,
   "url": "https://leetcode.com/problems/linked-list-cycle/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Fast & Slow Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 11: Linked List (Part 1)",
     "o": 1104,
     "a": "Detect Cycle in a LL"
    }
   ]
  },
  {
   "id": "lc:linked-list-cycle-ii",
   "title": "Linked List Cycle II",
   "diff": "Medium",
   "num": 142,
   "url": "https://leetcode.com/problems/linked-list-cycle-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "linked-list",
   "pat": "Fast & Slow Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 11: Linked List (Part 1)",
     "o": 1103,
     "a": "Remove Cycle in a LL"
    }
   ]
  },
  {
   "id": "lc:merge-two-sorted-lists",
   "title": "Merge Two Sorted Lists",
   "diff": "Easy",
   "num": 21,
   "url": "https://leetcode.com/problems/merge-two-sorted-lists/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 11: Linked List (Part 1)",
     "o": 1105,
     "a": "Merge 2 Sorted LL"
    }
   ]
  },
  {
   "id": "lc:flatten-a-multilevel-doubly-linked-list",
   "title": "Flatten a Multilevel Doubly Linked List",
   "diff": "Medium",
   "num": 430,
   "url": "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 11: Linked List (Part 1)",
     "o": 1106,
     "a": "Flatten a Linked List"
    }
   ]
  },
  {
   "id": "lc:palindrome-linked-list",
   "title": "Palindrome Linked List",
   "diff": "Easy",
   "num": 234,
   "url": "https://leetcode.com/problems/palindrome-linked-list/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "linked-list",
   "pat": "Fast & Slow Pointers",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 12: Linked List (Part 2)",
     "o": 1201,
     "a": "Is LL a Palindrome or Not"
    }
   ]
  },
  {
   "id": "lc:copy-list-with-random-pointer",
   "title": "Copy List with Random Pointer",
   "diff": "Medium",
   "num": 138,
   "url": "https://leetcode.com/problems/copy-list-with-random-pointer/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 12: Linked List (Part 2)",
     "o": 1202,
     "a": "Clone List with Random Pointers"
    }
   ]
  },
  {
   "id": "lc:reverse-linked-list-ii",
   "title": "Reverse Linked List II",
   "diff": "Medium",
   "num": 92,
   "url": "https://leetcode.com/problems/reverse-linked-list-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 12: Linked List (Part 2)",
     "o": 1203,
     "a": "Reverse Linked List II"
    }
   ]
  },
  {
   "id": "lc:add-two-numbers",
   "title": "Add Two Numbers",
   "diff": "Medium",
   "num": 2,
   "url": "https://leetcode.com/problems/add-two-numbers/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 12: Linked List (Part 2)",
     "o": 1204,
     "a": "Add 2 Numbers"
    }
   ]
  },
  {
   "id": "lc:rotate-list",
   "title": "Rotate List",
   "diff": "Medium",
   "num": 61,
   "url": "https://leetcode.com/problems/rotate-list/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 12: Linked List (Part 2)",
     "o": 1206,
     "a": "Rotate a Linked List"
    }
   ]
  },
  {
   "id": "lc:reverse-nodes-in-k-group",
   "title": "Reverse Nodes in k-Group",
   "diff": "Hard",
   "num": 25,
   "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 12: Linked List (Part 2)",
     "o": 1205,
     "a": "Reverse Nodes in K Groups"
    }
   ]
  },
  {
   "id": "lc:lru-cache",
   "title": "LRU Cache",
   "diff": "Medium",
   "num": 146,
   "url": "https://leetcode.com/problems/lru-cache/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Design",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 14: Stacks & Queues (Part 2)",
     "o": 1403,
     "a": "LRU Cache"
    }
   ],
   "note": "Hash map + doubly linked list."
  },
  {
   "id": "lc:reorder-list",
   "title": "Reorder List",
   "diff": "Medium",
   "num": 143,
   "url": "https://leetcode.com/problems/reorder-list/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Linked List",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9512
    }
   ]
  },
  {
   "id": "lc:remove-nth-node-from-end-of-list",
   "title": "Remove Nth Node From End of List",
   "diff": "Medium",
   "num": 19,
   "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "linked-list",
   "pat": "Two Pointers",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9513
    }
   ]
  },
  {
   "id": "lc:valid-parentheses",
   "title": "Valid Parentheses",
   "diff": "Easy",
   "num": 20,
   "url": "https://leetcode.com/problems/valid-parentheses/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "stack-queue",
   "pat": "Stack",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 13: Stacks & Queues (Part 1)",
     "o": 1302,
     "a": "Valid Parentheses"
    }
   ]
  },
  {
   "id": "lc:implement-queue-using-stacks",
   "title": "Implement Queue using Stacks",
   "diff": "Easy",
   "num": 232,
   "url": "https://leetcode.com/problems/implement-queue-using-stacks/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Stack",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 13: Stacks & Queues (Part 1)",
     "o": 1301,
     "a": "Implement Queue using Stack"
    }
   ]
  },
  {
   "id": "lc:implement-stack-using-queues",
   "title": "Implement Stack using Queues",
   "diff": "Easy",
   "num": 225,
   "url": "https://leetcode.com/problems/implement-stack-using-queues/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Stack",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 13: Stacks & Queues (Part 1)",
     "o": 1304,
     "a": "Implement Stack using Queue"
    }
   ]
  },
  {
   "id": "gfg:reverse-first-k-elements-of-queue",
   "title": "Reverse First K Elements of Queue",
   "diff": "Easy",
   "url": "https://www.geeksforgeeks.org/problems/reverse-first-k-elements-of-queue/1",
   "site": "GFG",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Stack",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 13: Stacks & Queues (Part 1)",
     "o": 1306,
     "a": "Reverse 1st K Elements of Queue"
    }
   ]
  },
  {
   "id": "lc:min-stack",
   "title": "Min Stack",
   "diff": "Medium",
   "num": 155,
   "url": "https://leetcode.com/problems/min-stack/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "stack-queue",
   "pat": "Design",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 14: Stacks & Queues (Part 2)",
     "o": 1405,
     "a": "Get Min Element from Stack"
    }
   ]
  },
  {
   "id": "lc:time-needed-to-buy-tickets",
   "title": "Time Needed to Buy Tickets",
   "diff": "Easy",
   "num": 2073,
   "url": "https://leetcode.com/problems/time-needed-to-buy-tickets/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Simulation",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 14: Stacks & Queues (Part 2)",
     "o": 1404,
     "a": "Time needed to Buy Tickets"
    }
   ]
  },
  {
   "id": "gfg:sort-a-stack",
   "title": "Sort a Stack",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/sort-a-stack/1",
   "site": "GFG",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Stack",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 15: Stacks & Queues (Part 3)",
     "o": 1503,
     "a": "Sort a Stack"
    }
   ]
  },
  {
   "id": "lc:next-greater-element-i",
   "title": "Next Greater Element I",
   "diff": "Easy",
   "num": 496,
   "url": "https://leetcode.com/problems/next-greater-element-i/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Monotonic Stack/Queue",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 13: Stacks & Queues (Part 1)",
     "o": 1303,
     "a": "Next Greater Element I"
    }
   ]
  },
  {
   "id": "lc:next-greater-element-ii",
   "title": "Next Greater Element II",
   "diff": "Medium",
   "num": 503,
   "url": "https://leetcode.com/problems/next-greater-element-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Monotonic Stack/Queue",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 14: Stacks & Queues (Part 2)",
     "o": 1401,
     "a": "Next Greater Element II"
    }
   ]
  },
  {
   "id": "lc:online-stock-span",
   "title": "Online Stock Span",
   "diff": "Medium",
   "num": 901,
   "url": "https://leetcode.com/problems/online-stock-span/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Monotonic Stack/Queue",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 15: Stacks & Queues (Part 3)",
     "o": 1501,
     "a": "Stock Span"
    }
   ]
  },
  {
   "id": "gfg:the-celebrity-problem",
   "title": "Celebrity Problem",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/the-celebrity-problem/1",
   "site": "GFG",
   "nc150": false,
   "sec": "stack-queue",
   "pat": "Stack",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 14: Stacks & Queues (Part 2)",
     "o": 1402,
     "a": "Celebrity Problem"
    }
   ],
   "note": "Apna linked LeetCode 277, which needs Premium; this GFG version is free."
  },
  {
   "id": "lc:largest-rectangle-in-histogram",
   "title": "Largest Rectangle in Histogram",
   "diff": "Hard",
   "num": 84,
   "url": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "stack-queue",
   "pat": "Monotonic Stack/Queue",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 5: Array (Part 5)",
     "o": 503,
     "a": "Largest Rectangle in a Histogram"
    },
    {
     "s": "Apna DSA",
     "g": "Day 15: Stacks & Queues (Part 3)",
     "o": 1505,
     "a": "Max Area in Histogram"
    }
   ],
   "note": "Apna lists this twice (Day 5 and Day 15)."
  },
  {
   "id": "lc:daily-temperatures",
   "title": "Daily Temperatures",
   "diff": "Medium",
   "num": 739,
   "url": "https://leetcode.com/problems/daily-temperatures/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "stack-queue",
   "pat": "Monotonic Stack/Queue",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9514
    }
   ]
  },
  {
   "id": "lc:evaluate-reverse-polish-notation",
   "title": "Evaluate Reverse Polish Notation",
   "diff": "Medium",
   "num": 150,
   "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "stack-queue",
   "pat": "Stack",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9515
    }
   ]
  },
  {
   "id": "lc:car-fleet",
   "title": "Car Fleet",
   "diff": "Medium",
   "num": 853,
   "url": "https://leetcode.com/problems/car-fleet/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "stack-queue",
   "pat": "Stack",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9516
    }
   ]
  },
  {
   "id": "lc:binary-tree-preorder-traversal",
   "title": "Binary Tree Preorder Traversal",
   "diff": "Easy",
   "num": 144,
   "url": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 16: Binary Trees (Part 1)",
     "o": 1601,
     "a": "Preorder Traversal"
    }
   ]
  },
  {
   "id": "lc:binary-tree-inorder-traversal",
   "title": "Binary Tree Inorder Traversal",
   "diff": "Easy",
   "num": 94,
   "url": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 16: Binary Trees (Part 1)",
     "o": 1603,
     "a": "Inorder Traversal"
    },
    {
     "s": "Apna DSA",
     "g": "Day 17: Binary Trees (Part 2)",
     "o": 1703,
     "a": "Morris Inorder Traversal"
    }
   ],
   "note": "Do it recursively, iteratively, then with Morris traversal (O(1) space). Apna links this problem for both."
  },
  {
   "id": "lc:binary-tree-postorder-traversal",
   "title": "Binary Tree Postorder Traversal",
   "diff": "Easy",
   "num": 145,
   "url": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 16: Binary Trees (Part 1)",
     "o": 1606,
     "a": "Postorder Traversal"
    }
   ]
  },
  {
   "id": "lc:binary-tree-level-order-traversal",
   "title": "Binary Tree Level Order Traversal",
   "diff": "Medium",
   "num": 102,
   "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree BFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 16: Binary Trees (Part 1)",
     "o": 1602,
     "a": "Level Order Traversal"
    }
   ]
  },
  {
   "id": "lc:same-tree",
   "title": "Same Tree",
   "diff": "Easy",
   "num": 100,
   "url": "https://leetcode.com/problems/same-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 17: Binary Trees (Part 2)",
     "o": 1705,
     "a": "Are 2 Trees Identical or Not"
    }
   ]
  },
  {
   "id": "lc:symmetric-tree",
   "title": "Symmetric Tree",
   "diff": "Easy",
   "num": 101,
   "url": "https://leetcode.com/problems/symmetric-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 16: Binary Trees (Part 1)",
     "o": 1605,
     "a": "Symmetric Tree"
    },
    {
     "s": "Apna DSA",
     "g": "Day 17: Binary Trees (Part 2)",
     "o": 1706,
     "a": "Check if BT Mirror of itself or not"
    }
   ],
   "note": "Apna lists this twice under different names."
  },
  {
   "id": "lc:balanced-binary-tree",
   "title": "Balanced Binary Tree",
   "diff": "Easy",
   "num": 110,
   "url": "https://leetcode.com/problems/balanced-binary-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 17: Binary Trees (Part 2)",
     "o": 1702,
     "a": "Is Tree Height Balanced"
    }
   ]
  },
  {
   "id": "lc:diameter-of-binary-tree",
   "title": "Diameter of Binary Tree",
   "diff": "Easy",
   "num": 543,
   "url": "https://leetcode.com/problems/diameter-of-binary-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 17: Binary Trees (Part 2)",
     "o": 1704,
     "a": "Diameter of a Tree"
    }
   ]
  },
  {
   "id": "lc:subtree-of-another-tree",
   "title": "Subtree of Another Tree",
   "diff": "Easy",
   "num": 572,
   "url": "https://leetcode.com/problems/subtree-of-another-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 17: Binary Trees (Part 2)",
     "o": 1701,
     "a": "Subtree of Another Tree"
    }
   ]
  },
  {
   "id": "lc:binary-tree-zigzag-level-order-traversal",
   "title": "Binary Tree Zigzag Level Order Traversal",
   "diff": "Medium",
   "num": 103,
   "url": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree BFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 19: Binary Trees (Part 4)",
     "o": 1905,
     "a": "Zig Zag Traversal of BT"
    }
   ]
  },
  {
   "id": "lc:maximum-level-sum-of-a-binary-tree",
   "title": "Maximum Level Sum of a Binary Tree",
   "diff": "Medium",
   "num": 1161,
   "url": "https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree BFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 18: Binary Trees (Part 3)",
     "o": 1805,
     "a": "Kth Level of Tree"
    }
   ]
  },
  {
   "id": "lc:maximum-width-of-binary-tree",
   "title": "Maximum Width of Binary Tree",
   "diff": "Medium",
   "num": 662,
   "url": "https://leetcode.com/problems/maximum-width-of-binary-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree BFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 19: Binary Trees (Part 4)",
     "o": 1903,
     "a": "Max Width of BT"
    }
   ]
  },
  {
   "id": "lc:populating-next-right-pointers-in-each-node",
   "title": "Populating Next Right Pointers in Each Node",
   "diff": "Medium",
   "num": 116,
   "url": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree BFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 21: BST (Part 2)",
     "o": 2104,
     "a": "Populate Next Right Pointers"
    }
   ]
  },
  {
   "id": "lc:lowest-common-ancestor-of-a-binary-tree",
   "title": "Lowest Common Ancestor of a Binary Tree",
   "diff": "Medium",
   "num": 236,
   "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 18: Binary Trees (Part 3)",
     "o": 1804,
     "a": "Lowest Common Ancestor (LCA)"
    }
   ]
  },
  {
   "id": "lc:construct-binary-tree-from-preorder-and-inorder-traversal",
   "title": "Construct Binary Tree from Preorder and Inorder Traversal",
   "diff": "Medium",
   "num": 105,
   "url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 18: Binary Trees (Part 3)",
     "o": 1806,
     "a": "Construct BT from Inorder & Preorder"
    }
   ]
  },
  {
   "id": "lc:construct-binary-tree-from-inorder-and-postorder-traversal",
   "title": "Construct Binary Tree from Inorder and Postorder Traversal",
   "diff": "Medium",
   "num": 106,
   "url": "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 19: Binary Trees (Part 4)",
     "o": 1904,
     "a": "Construct BT from Inorder and Postorder"
    }
   ]
  },
  {
   "id": "lc:flatten-binary-tree-to-linked-list",
   "title": "Flatten Binary Tree to Linked List",
   "diff": "Medium",
   "num": 114,
   "url": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 19: Binary Trees (Part 4)",
     "o": 1901,
     "a": "Flatten BT to LL"
    }
   ]
  },
  {
   "id": "lc:binary-tree-maximum-path-sum",
   "title": "Binary Tree Maximum Path Sum",
   "diff": "Hard",
   "num": 124,
   "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 19: Binary Trees (Part 4)",
     "o": 1902,
     "a": "Max Path Sum"
    }
   ]
  },
  {
   "id": "lc:serialize-and-deserialize-binary-tree",
   "title": "Serialize and Deserialize Binary Tree",
   "diff": "Hard",
   "num": 297,
   "url": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 22: BST (Part 3)",
     "o": 2202,
     "a": "Serialize & Deserialize BST"
    }
   ],
   "note": "Apna's title says BST but links this binary-tree version (LeetCode 449 is the BST one)."
  },
  {
   "id": "gfg:top-view-of-binary-tree",
   "title": "Top View of Binary Tree",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1",
   "site": "GFG",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree BFS",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 18: Binary Trees (Part 3)",
     "o": 1803,
     "a": "Top View of a Tree"
    }
   ]
  },
  {
   "id": "gfg:bottom-view-of-binary-tree",
   "title": "Bottom View of Binary Tree",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1",
   "site": "GFG",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree BFS",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 18: Binary Trees (Part 3)",
     "o": 1802,
     "a": "Bottom View of a Tree"
    }
   ]
  },
  {
   "id": "lc:kth-ancestor-of-a-tree-node",
   "title": "Kth Ancestor of a Tree Node",
   "diff": "Hard",
   "num": 1483,
   "url": "https://leetcode.com/problems/kth-ancestor-of-a-tree-node/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 19: Binary Trees (Part 4)",
     "o": 1906,
     "a": "Kth Ancestor"
    }
   ],
   "note": "Needs binary lifting."
  },
  {
   "id": "lc:invert-binary-tree",
   "title": "Invert Binary Tree",
   "diff": "Easy",
   "num": 226,
   "url": "https://leetcode.com/problems/invert-binary-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9517
    }
   ]
  },
  {
   "id": "lc:maximum-depth-of-binary-tree",
   "title": "Maximum Depth of Binary Tree",
   "diff": "Easy",
   "num": 104,
   "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9518
    }
   ]
  },
  {
   "id": "lc:binary-tree-right-side-view",
   "title": "Binary Tree Right Side View",
   "diff": "Medium",
   "num": 199,
   "url": "https://leetcode.com/problems/binary-tree-right-side-view/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree BFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9519
    }
   ]
  },
  {
   "id": "lc:count-good-nodes-in-binary-tree",
   "title": "Count Good Nodes in Binary Tree",
   "diff": "Medium",
   "num": 1448,
   "url": "https://leetcode.com/problems/count-good-nodes-in-binary-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "trees",
   "pat": "Tree DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9520
    }
   ]
  },
  {
   "id": "lc:validate-binary-search-tree",
   "title": "Validate Binary Search Tree",
   "diff": "Medium",
   "num": 98,
   "url": "https://leetcode.com/problems/validate-binary-search-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 20: BST (Part 1)",
     "o": 2001,
     "a": "Validate BST"
    }
   ]
  },
  {
   "id": "lc:convert-sorted-array-to-binary-search-tree",
   "title": "Convert Sorted Array to Binary Search Tree",
   "diff": "Easy",
   "num": 108,
   "url": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 20: BST (Part 1)",
     "o": 2004,
     "a": "Sorted Array to Balanced BST"
    }
   ]
  },
  {
   "id": "lc:kth-smallest-element-in-a-bst",
   "title": "Kth Smallest Element in a BST",
   "diff": "Medium",
   "num": 230,
   "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 20: BST (Part 1)",
     "o": 2005,
     "a": "Kth Smallest in BST"
    }
   ]
  },
  {
   "id": "lc:lowest-common-ancestor-of-a-binary-search-tree",
   "title": "Lowest Common Ancestor of a Binary Search Tree",
   "diff": "Medium",
   "num": 235,
   "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 20: BST (Part 1)",
     "o": 2002,
     "a": "LCA in BST"
    }
   ]
  },
  {
   "id": "lc:minimum-distance-between-bst-nodes",
   "title": "Minimum Distance Between BST Nodes",
   "diff": "Easy",
   "num": 783,
   "url": "https://leetcode.com/problems/minimum-distance-between-bst-nodes/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 16: Binary Trees (Part 1)",
     "o": 1604,
     "a": "Minimum Distance between Nodes"
    }
   ]
  },
  {
   "id": "lc:binary-search-tree-iterator",
   "title": "Binary Search Tree Iterator",
   "diff": "Medium",
   "num": 173,
   "url": "https://leetcode.com/problems/binary-search-tree-iterator/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 21: BST (Part 2)",
     "o": 2103,
     "a": "BST Iterator"
    }
   ]
  },
  {
   "id": "lc:construct-binary-search-tree-from-preorder-traversal",
   "title": "Construct Binary Search Tree from Preorder Traversal",
   "diff": "Medium",
   "num": 1008,
   "url": "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 21: BST (Part 2)",
     "o": 2105,
     "a": "Construct from Preorder"
    }
   ]
  },
  {
   "id": "lc:increasing-order-search-tree",
   "title": "Increasing Order Search Tree",
   "diff": "Easy",
   "num": 897,
   "url": "https://leetcode.com/problems/increasing-order-search-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 21: BST (Part 2)",
     "o": 2102,
     "a": "Flatten BST to Sorted list"
    }
   ],
   "note": "Apna linked LeetCode 426, which needs Premium; this is the free equivalent."
  },
  {
   "id": "lc:delete-node-in-a-bst",
   "title": "Delete Node in a BST",
   "diff": "Medium",
   "num": 450,
   "url": "https://leetcode.com/problems/delete-node-in-a-bst/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 22: BST (Part 3)",
     "o": 2203,
     "a": "Inorder Predecessor"
    }
   ],
   "note": "Apna's title is Inorder Predecessor; its link goes here. Deleting a node uses the inorder predecessor/successor."
  },
  {
   "id": "gfg:inorder-successor-in-bst",
   "title": "Inorder Successor in BST",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/inorder-successor-in-bst/1",
   "site": "GFG",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 22: BST (Part 3)",
     "o": 2205,
     "a": "Inorder Successor"
    }
   ],
   "note": "Apna linked LeetCode 285, which needs Premium; this GFG version is free."
  },
  {
   "id": "lc:binary-search-tree-to-greater-sum-tree",
   "title": "Binary Search Tree to Greater Sum Tree",
   "diff": "Medium",
   "num": 1038,
   "url": "https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 18: Binary Trees (Part 3)",
     "o": 1801,
     "a": "Transform to Sum Tree"
    }
   ],
   "note": "Apna's title is Transform to Sum Tree (a GFG binary-tree problem); its link goes to this BST problem."
  },
  {
   "id": "lc:recover-binary-search-tree",
   "title": "Recover Binary Search Tree",
   "diff": "Medium",
   "num": 99,
   "url": "https://leetcode.com/problems/recover-binary-search-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 21: BST (Part 2)",
     "o": 2101,
     "a": "Recover BST"
    }
   ]
  },
  {
   "id": "lc:all-elements-in-two-binary-search-trees",
   "title": "All Elements in Two Binary Search Trees",
   "diff": "Medium",
   "num": 1305,
   "url": "https://leetcode.com/problems/all-elements-in-two-binary-search-trees/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 22: BST (Part 3)",
     "o": 2201,
     "a": "Merge 2 BSTs"
    }
   ],
   "note": "Apna linked LeetCode 1932, a much harder and different problem. This is the classic merge-two-BSTs problem."
  },
  {
   "id": "lc:maximum-sum-bst-in-binary-tree",
   "title": "Maximum Sum BST in Binary Tree",
   "diff": "Hard",
   "num": 1373,
   "url": "https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "bst",
   "pat": "BST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 22: BST (Part 3)",
     "o": 2204,
     "a": "Largest BST in BT"
    }
   ],
   "note": "Apna linked LeetCode 333 (Premium). This free problem uses the same bottom-up technique."
  },
  {
   "id": "lc:kth-largest-element-in-a-stream",
   "title": "Kth Largest Element in a Stream",
   "diff": "Easy",
   "num": 703,
   "url": "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "Heap / Top-K",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 20: BST (Part 1)",
     "o": 2003,
     "a": "Kth largest in BST"
    }
   ],
   "note": "Apna listed this as 'Kth largest in BST', but it's a heap problem. Kth Smallest Element in a BST covers the BST version."
  },
  {
   "id": "lc:kth-largest-element-in-an-array",
   "title": "Kth Largest Element in an Array",
   "diff": "Medium",
   "num": 215,
   "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "Heap / Top-K",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9005
    }
   ]
  },
  {
   "id": "lc:top-k-frequent-elements",
   "title": "Top K Frequent Elements",
   "diff": "Medium",
   "num": 347,
   "url": "https://leetcode.com/problems/top-k-frequent-elements/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "Heap / Top-K",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 23: Heaps",
     "o": 2303,
     "a": "K most Frequent Elements"
    }
   ]
  },
  {
   "id": "lc:k-closest-points-to-origin",
   "title": "K Closest Points to Origin",
   "diff": "Medium",
   "num": 973,
   "url": "https://leetcode.com/problems/k-closest-points-to-origin/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "Heap / Top-K",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9006
    }
   ]
  },
  {
   "id": "lc:kth-smallest-element-in-a-sorted-matrix",
   "title": "Kth Smallest Element in a Sorted Matrix",
   "diff": "Medium",
   "num": 378,
   "url": "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "heap",
   "pat": "Heap / Top-K",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 23: Heaps",
     "o": 2306,
     "a": "Kth Smallest Element"
    }
   ]
  },
  {
   "id": "lc:task-scheduler",
   "title": "Task Scheduler",
   "diff": "Medium",
   "num": 621,
   "url": "https://leetcode.com/problems/task-scheduler/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "Heap / Top-K",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9007
    }
   ]
  },
  {
   "id": "lc:merge-k-sorted-lists",
   "title": "Merge k Sorted Lists",
   "diff": "Hard",
   "num": 23,
   "url": "https://leetcode.com/problems/merge-k-sorted-lists/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "K-way Merge",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 23: Heaps",
     "o": 2302,
     "a": "Merge K Sorted Arrays"
    },
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9008
    }
   ],
   "note": "Apna's link pointed to the two-array merge by mistake. This is the k-way merge problem it meant, and one of the missing problems I flagged."
  },
  {
   "id": "lc:smallest-range-covering-elements-from-k-lists",
   "title": "Smallest Range Covering Elements from K Lists",
   "diff": "Hard",
   "num": 632,
   "url": "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "heap",
   "pat": "K-way Merge",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 23: Heaps",
     "o": 2305,
     "a": "Smallest Range in K Sorted List"
    }
   ]
  },
  {
   "id": "lc:find-median-from-data-stream",
   "title": "Find Median from Data Stream",
   "diff": "Hard",
   "num": 295,
   "url": "https://leetcode.com/problems/find-median-from-data-stream/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "Two Heaps",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 23: Heaps",
     "o": 2304,
     "a": "Median from Stream"
    }
   ]
  },
  {
   "id": "lc:last-stone-weight",
   "title": "Last Stone Weight",
   "diff": "Easy",
   "num": 1046,
   "url": "https://leetcode.com/problems/last-stone-weight/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "Heap / Top-K",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9521
    }
   ]
  },
  {
   "id": "lc:design-twitter",
   "title": "Design Twitter",
   "diff": "Medium",
   "num": 355,
   "url": "https://leetcode.com/problems/design-twitter/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "heap",
   "pat": "Design",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9522
    }
   ]
  },
  {
   "id": "lc:implement-trie-prefix-tree",
   "title": "Implement Trie (Prefix Tree)",
   "diff": "Medium",
   "num": 208,
   "url": "https://leetcode.com/problems/implement-trie-prefix-tree/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "tries",
   "pat": "Trie",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 24: Tries",
     "o": 2402,
     "a": "Implement a Trie"
    }
   ]
  },
  {
   "id": "lc:longest-word-in-dictionary",
   "title": "Longest Word in Dictionary",
   "diff": "Medium",
   "num": 720,
   "url": "https://leetcode.com/problems/longest-word-in-dictionary/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "tries",
   "pat": "Trie",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 24: Tries",
     "o": 2403,
     "a": "Longest String with All Prefix"
    }
   ],
   "note": "Apna linked LeetCode 1858, which needs Premium. This free problem is the same idea: every prefix must be a word."
  },
  {
   "id": "lc:search-suggestions-system",
   "title": "Search Suggestions System",
   "diff": "Medium",
   "num": 1268,
   "url": "https://leetcode.com/problems/search-suggestions-system/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "tries",
   "pat": "Trie",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 24: Tries",
     "o": 2404,
     "a": "Implement a Phone Directory"
    }
   ],
   "note": "Apna linked LeetCode 379 (Premium, and not a trie problem). GFG's Phone Directory trie problem is essentially this one."
  },
  {
   "id": "lc:maximum-xor-of-two-numbers-in-an-array",
   "title": "Maximum XOR of Two Numbers in an Array",
   "diff": "Medium",
   "num": 421,
   "url": "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "tries",
   "pat": "Trie",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 34: Miscellaneous",
     "o": 3402,
     "a": "Max XOR of Two Numbers"
    }
   ],
   "note": "Bitwise trie."
  },
  {
   "id": "lc:design-add-and-search-words-data-structure",
   "title": "Design Add and Search Words Data Structure",
   "diff": "Medium",
   "num": 211,
   "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "tries",
   "pat": "Trie",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9523
    }
   ]
  },
  {
   "id": "lc:word-search-ii",
   "title": "Word Search II",
   "diff": "Hard",
   "num": 212,
   "url": "https://leetcode.com/problems/word-search-ii/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "tries",
   "pat": "Trie",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9524
    }
   ]
  },
  {
   "id": "gfg:bfs-traversal-of-graph",
   "title": "BFS of Graph",
   "diff": "Easy",
   "url": "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
   "site": "GFG",
   "nc150": false,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 25: Graphs (Part 1)",
     "o": 2501,
     "a": "BFS : Breadth First Search"
    }
   ]
  },
  {
   "id": "gfg:depth-first-traversal-for-a-graph",
   "title": "DFS of Graph",
   "diff": "Easy",
   "url": "https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
   "site": "GFG",
   "nc150": false,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 25: Graphs (Part 1)",
     "o": 2502,
     "a": "DFS : Depth First Search"
    }
   ]
  },
  {
   "id": "lc:flood-fill",
   "title": "Flood Fill",
   "diff": "Easy",
   "num": 733,
   "url": "https://leetcode.com/problems/flood-fill/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 26: Graphs (Part 2)",
     "o": 2601,
     "a": "Flood Fill Algorithm"
    }
   ]
  },
  {
   "id": "lc:number-of-islands",
   "title": "Number of Islands",
   "diff": "Medium",
   "num": 200,
   "url": "https://leetcode.com/problems/number-of-islands/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 28: Graphs (Part 4)",
     "o": 2802,
     "a": "Number of Islands"
    }
   ]
  },
  {
   "id": "lc:clone-graph",
   "title": "Clone Graph",
   "diff": "Medium",
   "num": 133,
   "url": "https://leetcode.com/problems/clone-graph/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 27: Graphs (Part 3)",
     "o": 2706,
     "a": "Clone a Graph"
    }
   ]
  },
  {
   "id": "lc:rotting-oranges",
   "title": "Rotting Oranges",
   "diff": "Medium",
   "num": 994,
   "url": "https://leetcode.com/problems/rotting-oranges/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 15: Stacks & Queues (Part 3)",
     "o": 1502,
     "a": "Rotten Oranges"
    },
    {
     "s": "Apna DSA",
     "g": "Day 27: Graphs (Part 3)",
     "o": 2701,
     "a": "Rotting Oranges"
    }
   ],
   "note": "Multi-source BFS. Apna lists this twice (Day 15 and Day 27)."
  },
  {
   "id": "lc:01-matrix",
   "title": "01 Matrix",
   "diff": "Medium",
   "num": 542,
   "url": "https://leetcode.com/problems/01-matrix/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 27: Graphs (Part 3)",
     "o": 2707,
     "a": "01 Matrix"
    }
   ]
  },
  {
   "id": "lc:is-graph-bipartite",
   "title": "Is Graph Bipartite?",
   "diff": "Medium",
   "num": 785,
   "url": "https://leetcode.com/problems/is-graph-bipartite/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 28: Graphs (Part 4)",
     "o": 2803,
     "a": "Is Graph Bipartite?"
    }
   ]
  },
  {
   "id": "gfg:detect-cycle-in-an-undirected-graph",
   "title": "Undirected Graph Cycle",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
   "site": "GFG",
   "nc150": false,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 25: Graphs (Part 1)",
     "o": 2503,
     "a": "Detect Cycle in Undirected using BFS"
    },
    {
     "s": "Apna DSA",
     "g": "Day 25: Graphs (Part 1)",
     "o": 2504,
     "a": "Detect Cycle in Undirected using DFS"
    }
   ],
   "note": "Solve it once with BFS and once with DFS (Apna lists both). Apna's links for these went to the wrong problems."
  },
  {
   "id": "gfg:detect-cycle-in-a-directed-graph",
   "title": "Directed Graph Cycle",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
   "site": "GFG",
   "nc150": false,
   "sec": "graphs",
   "pat": "Topological Sort",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 25: Graphs (Part 1)",
     "o": 2505,
     "a": "Detect Cycle in Directed using DFS"
    },
    {
     "s": "Apna DSA",
     "g": "Day 25: Graphs (Part 1)",
     "o": 2506,
     "a": "Detect Cycle in Directed using BFS"
    }
   ],
   "note": "Solve it with DFS colouring and with Kahn's BFS (Apna lists both)."
  },
  {
   "id": "gfg:topological-sort",
   "title": "Topological Sort",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/topological-sort/1",
   "site": "GFG",
   "nc150": false,
   "sec": "graphs",
   "pat": "Topological Sort",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 26: Graphs (Part 2)",
     "o": 2602,
     "a": "Topological Sorting (DFS)"
    },
    {
     "s": "Apna DSA",
     "g": "Day 26: Graphs (Part 2)",
     "o": 2603,
     "a": "Topological Sorting (BFS)"
    }
   ],
   "note": "Solve it with DFS and with Kahn's BFS (Apna lists both)."
  },
  {
   "id": "lc:course-schedule",
   "title": "Course Schedule",
   "diff": "Medium",
   "num": 207,
   "url": "https://leetcode.com/problems/course-schedule/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Topological Sort",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 25: Graphs (Part 1)",
     "o": 2503,
     "a": "Detect Cycle in Undirected using BFS"
    }
   ],
   "note": "Apna attached this to undirected-cycle detection, but it's a directed-graph cycle problem."
  },
  {
   "id": "lc:course-schedule-ii",
   "title": "Course Schedule II",
   "diff": "Medium",
   "num": 210,
   "url": "https://leetcode.com/problems/course-schedule-ii/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Topological Sort",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 26: Graphs (Part 2)",
     "o": 2604,
     "a": "Course Schedule II"
    }
   ]
  },
  {
   "id": "lc:number-of-provinces",
   "title": "Number of Provinces",
   "diff": "Medium",
   "num": 547,
   "url": "https://leetcode.com/problems/number-of-provinces/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "graphs",
   "pat": "Union-Find",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 28: Graphs (Part 4)",
     "o": 2801,
     "a": "Number of Provinces"
    }
   ]
  },
  {
   "id": "lc:redundant-connection",
   "title": "Redundant Connection",
   "diff": "Medium",
   "num": 684,
   "url": "https://leetcode.com/problems/redundant-connection/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Union-Find",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 25: Graphs (Part 1)",
     "o": 2505,
     "a": "Detect Cycle in Directed using DFS"
    }
   ],
   "note": "Apna attached this to directed-cycle detection, but it's an undirected-graph problem (union-find)."
  },
  {
   "id": "lc:most-stones-removed-with-same-row-or-column",
   "title": "Most Stones Removed with Same Row or Column",
   "diff": "Medium",
   "num": 947,
   "url": "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "graphs",
   "pat": "Union-Find",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 28: Graphs (Part 4)",
     "o": 2805,
     "a": "Most Stones Removed"
    }
   ]
  },
  {
   "id": "lc:max-area-of-island",
   "title": "Max Area of Island",
   "diff": "Medium",
   "num": 695,
   "url": "https://leetcode.com/problems/max-area-of-island/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9525
    }
   ]
  },
  {
   "id": "lc:pacific-atlantic-water-flow",
   "title": "Pacific Atlantic Water Flow",
   "diff": "Medium",
   "num": 417,
   "url": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9526
    }
   ]
  },
  {
   "id": "lc:surrounded-regions",
   "title": "Surrounded Regions",
   "diff": "Medium",
   "num": 130,
   "url": "https://leetcode.com/problems/surrounded-regions/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9527
    }
   ]
  },
  {
   "id": "lc:walls-and-gates",
   "title": "Walls and Gates 🔒",
   "diff": "Medium",
   "num": 286,
   "url": "https://www.lintcode.com/problem/663/",
   "alt": {
    "label": "LeetCode (Premium)",
    "url": "https://leetcode.com/problems/walls-and-gates/"
   },
   "site": "LintCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9528
    }
   ]
  },
  {
   "id": "lc:number-of-connected-components-in-an-undirected-graph",
   "title": "Number of Connected Components in an Undirected Graph 🔒",
   "diff": "Medium",
   "num": 323,
   "url": "https://www.lintcode.com/problem/3651/",
   "alt": {
    "label": "LeetCode (Premium)",
    "url": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/"
   },
   "site": "LintCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Union-Find",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9529
    }
   ]
  },
  {
   "id": "lc:graph-valid-tree",
   "title": "Graph Valid Tree 🔒",
   "diff": "Medium",
   "num": 261,
   "url": "https://www.lintcode.com/problem/178/",
   "alt": {
    "label": "LeetCode (Premium)",
    "url": "https://leetcode.com/problems/graph-valid-tree/"
   },
   "site": "LintCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Union-Find",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9530
    }
   ]
  },
  {
   "id": "lc:word-ladder",
   "title": "Word Ladder",
   "diff": "Hard",
   "num": 127,
   "url": "https://leetcode.com/problems/word-ladder/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "graphs",
   "pat": "Graph BFS/DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9531
    }
   ]
  },
  {
   "id": "gfg:implementing-dijkstra-set-1-adjacency-matrix",
   "title": "Dijkstra's Algorithm",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
   "site": "GFG",
   "nc150": false,
   "sec": "adv-graphs",
   "pat": "Shortest Path",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 26: Graphs (Part 2)",
     "o": 2606,
     "a": "Dijkstra's Algorithm"
    }
   ]
  },
  {
   "id": "gfg:distance-from-the-source-bellman-ford-algorithm",
   "title": "Bellman-Ford Algorithm",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/0",
   "site": "GFG",
   "nc150": false,
   "sec": "adv-graphs",
   "pat": "Shortest Path",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 27: Graphs (Part 3)",
     "o": 2702,
     "a": "Bellman Ford Algorithm"
    }
   ]
  },
  {
   "id": "lc:cheapest-flights-within-k-stops",
   "title": "Cheapest Flights Within K Stops",
   "diff": "Medium",
   "num": 787,
   "url": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "adv-graphs",
   "pat": "Shortest Path",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 26: Graphs (Part 2)",
     "o": 2605,
     "a": "Cheapest Flights within K Stops"
    }
   ]
  },
  {
   "id": "lc:number-of-ways-to-arrive-at-destination",
   "title": "Number of Ways to Arrive at Destination",
   "diff": "Medium",
   "num": 1976,
   "url": "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "adv-graphs",
   "pat": "Shortest Path",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 28: Graphs (Part 4)",
     "o": 2806,
     "a": "Number of Ways to Arrive at Destination"
    }
   ]
  },
  {
   "id": "lc:min-cost-to-connect-all-points",
   "title": "Min Cost to Connect All Points",
   "diff": "Medium",
   "num": 1584,
   "url": "https://leetcode.com/problems/min-cost-to-connect-all-points/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "adv-graphs",
   "pat": "MST",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 27: Graphs (Part 3)",
     "o": 2703,
     "a": "Prim's Algorithm (MST)"
    },
    {
     "s": "Apna DSA",
     "g": "Day 27: Graphs (Part 3)",
     "o": 2705,
     "a": "Kruskal's Algorithm (MST)"
    }
   ],
   "note": "Solve it with Prim's and with Kruskal's (Apna links this problem for both)."
  },
  {
   "id": "lc:critical-connections-in-a-network",
   "title": "Critical Connections in a Network",
   "diff": "Hard",
   "num": 1192,
   "url": "https://leetcode.com/problems/critical-connections-in-a-network/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "adv-graphs",
   "pat": "Graph BFS/DFS",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 28: Graphs (Part 4)",
     "o": 2807,
     "a": "Critical Connections in a Network"
    }
   ],
   "note": "Tarjan's bridges."
  },
  {
   "id": "lc:find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",
   "title": "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
   "diff": "Medium",
   "num": 1334,
   "url": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "adv-graphs",
   "pat": "Shortest Path",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 27: Graphs (Part 3)",
     "o": 2704,
     "a": "Floyd Warshall Algorithm"
    }
   ],
   "note": "Floyd-Warshall practice."
  },
  {
   "id": "gfg:strongly-connected-components-kosarajus-algo",
   "title": "Strongly Connected Components (Kosaraju's)",
   "diff": "Hard",
   "url": "https://www.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1",
   "site": "GFG",
   "nc150": false,
   "sec": "adv-graphs",
   "pat": "Graph BFS/DFS",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 28: Graphs (Part 4)",
     "o": 2804,
     "a": "Strongly Connected Components (Kosaraju's)"
    }
   ]
  },
  {
   "id": "lc:network-delay-time",
   "title": "Network Delay Time",
   "diff": "Medium",
   "num": 743,
   "url": "https://leetcode.com/problems/network-delay-time/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "adv-graphs",
   "pat": "Shortest Path",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9532
    }
   ]
  },
  {
   "id": "lc:reconstruct-itinerary",
   "title": "Reconstruct Itinerary",
   "diff": "Hard",
   "num": 332,
   "url": "https://leetcode.com/problems/reconstruct-itinerary/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "adv-graphs",
   "pat": "Graph BFS/DFS",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9533
    }
   ]
  },
  {
   "id": "lc:swim-in-rising-water",
   "title": "Swim in Rising Water",
   "diff": "Hard",
   "num": 778,
   "url": "https://leetcode.com/problems/swim-in-rising-water/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "adv-graphs",
   "pat": "Shortest Path",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9534
    }
   ]
  },
  {
   "id": "lc:alien-dictionary",
   "title": "Alien Dictionary 🔒",
   "diff": "Hard",
   "num": 269,
   "url": "https://www.lintcode.com/problem/892/",
   "alt": {
    "label": "LeetCode (Premium)",
    "url": "https://leetcode.com/problems/alien-dictionary/"
   },
   "site": "LintCode",
   "nc150": true,
   "sec": "adv-graphs",
   "pat": "Topological Sort",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9535
    }
   ]
  },
  {
   "id": "lc:fibonacci-number",
   "title": "Fibonacci Number",
   "diff": "Easy",
   "num": 509,
   "url": "https://leetcode.com/problems/fibonacci-number/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: 1D DP",
     "o": 4001,
     "a": "Fibonacci"
    }
   ]
  },
  {
   "id": "lc:climbing-stairs",
   "title": "Climbing Stairs",
   "diff": "Easy",
   "num": 70,
   "url": "https://leetcode.com/problems/climbing-stairs/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: 1D DP",
     "o": 4002,
     "a": "Climbing Stairs"
    }
   ]
  },
  {
   "id": "lc:min-cost-climbing-stairs",
   "title": "Min Cost Climbing Stairs",
   "diff": "Easy",
   "num": 746,
   "url": "https://leetcode.com/problems/min-cost-climbing-stairs/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: 1D DP",
     "o": 4003,
     "a": "Min Cost Climbing Stairs"
    }
   ]
  },
  {
   "id": "lc:house-robber",
   "title": "House Robber",
   "diff": "Medium",
   "num": 198,
   "url": "https://leetcode.com/problems/house-robber/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: 1D DP",
     "o": 4004,
     "a": "House Robber"
    }
   ]
  },
  {
   "id": "gfg:geek-jump",
   "title": "Geek Jump (Frog Jump)",
   "diff": "Easy",
   "url": "https://www.geeksforgeeks.org/problems/geek-jump/1",
   "site": "GFG",
   "nc150": false,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: 1D DP",
     "o": 4005,
     "a": "Frog Jump"
    }
   ]
  },
  {
   "id": "lc:house-robber-ii",
   "title": "House Robber II",
   "diff": "Medium",
   "num": 213,
   "url": "https://leetcode.com/problems/house-robber-ii/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: 1D DP",
     "o": 4006,
     "a": "House Robber II"
    }
   ]
  },
  {
   "id": "lc:decode-ways",
   "title": "Decode Ways",
   "diff": "Medium",
   "num": 91,
   "url": "https://leetcode.com/problems/decode-ways/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9009
    }
   ]
  },
  {
   "id": "lc:maximum-product-subarray",
   "title": "Maximum Product Subarray",
   "diff": "Medium",
   "num": 152,
   "url": "https://leetcode.com/problems/maximum-product-subarray/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 32: DP (Part 4)",
     "o": 3202,
     "a": "Max Product Subarray"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Miscellaneous",
     "o": 4708,
     "a": "Maximum Product Subarray"
    }
   ]
  },
  {
   "id": "lc:word-break",
   "title": "Word Break",
   "diff": "Medium",
   "num": 139,
   "url": "https://leetcode.com/problems/word-break/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-1d",
   "pat": "1D DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 24: Tries",
     "o": 2401,
     "a": "Word Break Problem"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Miscellaneous",
     "o": 4706,
     "a": "Word Break"
    }
   ]
  },
  {
   "id": "gfg:0-1-knapsack-problem0945",
   "title": "0-1 Knapsack Problem",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
   "site": "GFG",
   "nc150": false,
   "sec": "dp-knapsack",
   "pat": "Knapsack DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 29: DP (Part 1)",
     "o": 2901,
     "a": "0-1 Knapsack"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Knapsack",
     "o": 4101,
     "a": "0-1 Knapsack Problem"
    }
   ]
  },
  {
   "id": "lc:partition-equal-subset-sum",
   "title": "Partition Equal Subset Sum",
   "diff": "Medium",
   "num": 416,
   "url": "https://leetcode.com/problems/partition-equal-subset-sum/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-knapsack",
   "pat": "Knapsack DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Knapsack",
     "o": 4106,
     "a": "Partition Equal Subset Sum"
    }
   ]
  },
  {
   "id": "lc:target-sum",
   "title": "Target Sum",
   "diff": "Medium",
   "num": 494,
   "url": "https://leetcode.com/problems/target-sum/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-knapsack",
   "pat": "Knapsack DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 29: DP (Part 1)",
     "o": 2904,
     "a": "Target Sum Subset"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Knapsack",
     "o": 4104,
     "a": "Target Sum"
    }
   ]
  },
  {
   "id": "lc:last-stone-weight-ii",
   "title": "Last Stone Weight II",
   "diff": "Medium",
   "num": 1049,
   "url": "https://leetcode.com/problems/last-stone-weight-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-knapsack",
   "pat": "Knapsack DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Knapsack",
     "o": 4102,
     "a": "Last Stones Weight II"
    }
   ],
   "note": "This is the classic Minimum Subset Sum Difference problem."
  },
  {
   "id": "gfg:knapsack-with-duplicate-items4201",
   "title": "Unbounded Knapsack (Knapsack with Duplicate Items)",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/knapsack-with-duplicate-items4201/1",
   "site": "GFG",
   "nc150": false,
   "sec": "dp-knapsack",
   "pat": "Knapsack DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 29: DP (Part 1)",
     "o": 2905,
     "a": "Unbounded Knapsack"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Knapsack",
     "o": 4103,
     "a": "Unbounded Knapsack Problem"
    }
   ]
  },
  {
   "id": "lc:coin-change",
   "title": "Coin Change",
   "diff": "Medium",
   "num": 322,
   "url": "https://leetcode.com/problems/coin-change/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-knapsack",
   "pat": "Knapsack DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 29: DP (Part 1)",
     "o": 2902,
     "a": "Coin Change"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Knapsack",
     "o": 4105,
     "a": "Coin Change Problem"
    }
   ]
  },
  {
   "id": "lc:coin-change-ii",
   "title": "Coin Change II",
   "diff": "Medium",
   "num": 518,
   "url": "https://leetcode.com/problems/coin-change-ii/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-knapsack",
   "pat": "Knapsack DP",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9010
    }
   ]
  },
  {
   "id": "lc:partition-array-into-two-arrays-to-minimize-sum-difference",
   "title": "Partition Array Into Two Arrays to Minimize Sum Difference",
   "diff": "Hard",
   "num": 2035,
   "url": "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-knapsack",
   "pat": "Other DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 32: DP (Part 4)",
     "o": 3201,
     "a": "Minimum Partitioning"
    }
   ],
   "note": "Apna's title is Minimum Partitioning. The classic version is Last Stone Weight II; this one needs meet-in-the-middle and is much harder."
  },
  {
   "id": "lc:longest-common-subsequence",
   "title": "Longest Common Subsequence",
   "diff": "Medium",
   "num": 1143,
   "url": "https://leetcode.com/problems/longest-common-subsequence/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 30: DP (Part 2)",
     "o": 3002,
     "a": "Longest Common Subsequence"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: LCS",
     "o": 4201,
     "a": "Longest Common Subsequnce (LCS)"
    }
   ]
  },
  {
   "id": "gfg:longest-common-substring1452",
   "title": "Longest Common Substring",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/longest-common-substring1452/1",
   "site": "GFG",
   "nc150": false,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 30: DP (Part 2)",
     "o": 3001,
     "a": "Longest Common Substring"
    }
   ]
  },
  {
   "id": "lc:longest-increasing-subsequence",
   "title": "Longest Increasing Subsequence",
   "diff": "Medium",
   "num": 300,
   "url": "https://leetcode.com/problems/longest-increasing-subsequence/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 30: DP (Part 2)",
     "o": 3003,
     "a": "Longest Increasing Subsequence"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: LCS",
     "o": 4204,
     "a": "Longest Increasing Subsequence (LIS)"
    }
   ]
  },
  {
   "id": "lc:minimum-number-of-removals-to-make-mountain-array",
   "title": "Minimum Number of Removals to Make Mountain Array",
   "diff": "Hard",
   "num": 1671,
   "url": "https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 32: DP (Part 4)",
     "o": 3204,
     "a": "Longest Bitonic Subsequence"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: LCS",
     "o": 4206,
     "a": "Longest Bitonic Subsequence (LBS)"
    }
   ],
   "note": "Same as Longest Bitonic Subsequence: LIS from both sides."
  },
  {
   "id": "lc:edit-distance",
   "title": "Edit Distance",
   "diff": "Medium",
   "num": 72,
   "url": "https://leetcode.com/problems/edit-distance/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 30: DP (Part 2)",
     "o": 3004,
     "a": "Edit Distance"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: LCS",
     "o": 4205,
     "a": "Edit Distances"
    }
   ]
  },
  {
   "id": "lc:shortest-common-supersequence",
   "title": "Shortest Common Supersequence",
   "diff": "Hard",
   "num": 1092,
   "url": "https://leetcode.com/problems/shortest-common-supersequence/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: LCS",
     "o": 4203,
     "a": "Shortest Common Supersequence"
    }
   ]
  },
  {
   "id": "lc:longest-palindromic-subsequence",
   "title": "Longest Palindromic Subsequence",
   "diff": "Medium",
   "num": 516,
   "url": "https://leetcode.com/problems/longest-palindromic-subsequence/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 30: DP (Part 2)",
     "o": 3005,
     "a": "Longest Palindromic Subsequence"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: MCM",
     "o": 4505,
     "a": "Longest Palindromic Subsequences"
    }
   ]
  },
  {
   "id": "lc:longest-palindromic-substring",
   "title": "Longest Palindromic Substring",
   "diff": "Medium",
   "num": 5,
   "url": "https://leetcode.com/problems/longest-palindromic-substring/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9011
    }
   ]
  },
  {
   "id": "lc:palindromic-substrings",
   "title": "Palindromic Substrings",
   "diff": "Medium",
   "num": 647,
   "url": "https://leetcode.com/problems/palindromic-substrings/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9012
    }
   ]
  },
  {
   "id": "lc:palindrome-partitioning-ii",
   "title": "Palindrome Partitioning II",
   "diff": "Hard",
   "num": 132,
   "url": "https://leetcode.com/problems/palindrome-partitioning-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 31: DP (Part 3)",
     "o": 3104,
     "a": "Palindromic Partitioning"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Miscellaneous",
     "o": 4707,
     "a": "Palindromic Partitioning DP"
    }
   ],
   "note": "Both Apna sheets linked LeetCode 131 (the backtracking version) for this DP problem. LeetCode 132 is the DP one."
  },
  {
   "id": "lc:interleaving-string",
   "title": "Interleaving String",
   "diff": "Medium",
   "num": 97,
   "url": "https://leetcode.com/problems/interleaving-string/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9013
    }
   ]
  },
  {
   "id": "lc:wildcard-matching",
   "title": "Wildcard Matching",
   "diff": "Hard",
   "num": 44,
   "url": "https://leetcode.com/problems/wildcard-matching/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 32: DP (Part 4)",
     "o": 3203,
     "a": "Wildcard Pattern Matching"
    }
   ]
  },
  {
   "id": "lc:distinct-subsequences",
   "title": "Distinct Subsequences",
   "diff": "Hard",
   "num": 115,
   "url": "https://leetcode.com/problems/distinct-subsequences/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9536
    }
   ]
  },
  {
   "id": "lc:regular-expression-matching",
   "title": "Regular Expression Matching",
   "diff": "Hard",
   "num": 10,
   "url": "https://leetcode.com/problems/regular-expression-matching/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9537
    }
   ]
  },
  {
   "id": "gfg:box-stacking",
   "title": "Box Stacking",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/box-stacking/1",
   "site": "GFG",
   "nc150": false,
   "sec": "dp-strings",
   "pat": "String DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: LCS",
     "o": 4202,
     "a": "Box Stacking"
    }
   ],
   "note": "An LIS variant."
  },
  {
   "id": "lc:unique-paths",
   "title": "Unique Paths",
   "diff": "Medium",
   "num": 62,
   "url": "https://leetcode.com/problems/unique-paths/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Grid DP",
     "o": 4403,
     "a": "Unique Paths"
    }
   ]
  },
  {
   "id": "lc:unique-paths-ii",
   "title": "Unique Paths II",
   "diff": "Medium",
   "num": 63,
   "url": "https://leetcode.com/problems/unique-paths-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Grid DP",
     "o": 4401,
     "a": "Unique Paths II"
    }
   ]
  },
  {
   "id": "lc:minimum-path-sum",
   "title": "Minimum Path Sum",
   "diff": "Medium",
   "num": 64,
   "url": "https://leetcode.com/problems/minimum-path-sum/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Grid DP",
     "o": 4404,
     "a": "Min Path Sum"
    }
   ],
   "note": "Apna's DP sheet linked Minimum Falling Path Sum by mistake (also included, as optional)."
  },
  {
   "id": "lc:triangle",
   "title": "Triangle",
   "diff": "Medium",
   "num": 120,
   "url": "https://leetcode.com/problems/triangle/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Grid DP",
     "o": 4405,
     "a": "Triangle"
    }
   ]
  },
  {
   "id": "lc:dungeon-game",
   "title": "Dungeon Game",
   "diff": "Hard",
   "num": 174,
   "url": "https://leetcode.com/problems/dungeon-game/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Grid DP",
     "o": 4407,
     "a": "Dungeon Game"
    }
   ]
  },
  {
   "id": "lc:longest-increasing-path-in-a-matrix",
   "title": "Longest Increasing Path in a Matrix",
   "diff": "Hard",
   "num": 329,
   "url": "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9014
    }
   ],
   "note": "DFS + memoization."
  },
  {
   "id": "lc:minimum-falling-path-sum",
   "title": "Minimum Falling Path Sum",
   "diff": "Medium",
   "num": 931,
   "url": "https://leetcode.com/problems/minimum-falling-path-sum/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Grid DP",
     "o": 4404,
     "a": "Min Path Sum"
    }
   ],
   "note": "This is what Apna's 'Min Path Sum' link actually opens."
  },
  {
   "id": "lc:cherry-pickup-ii",
   "title": "Cherry Pickup II",
   "diff": "Hard",
   "num": 1463,
   "url": "https://leetcode.com/problems/cherry-pickup-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Grid DP",
     "o": 4402,
     "a": "Cherry Pickup II"
    }
   ]
  },
  {
   "id": "lc:cherry-pickup",
   "title": "Cherry Pickup",
   "diff": "Hard",
   "num": 741,
   "url": "https://leetcode.com/problems/cherry-pickup/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-grid",
   "pat": "Grid DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Grid DP",
     "o": 4406,
     "a": "Cherry Pickup"
    }
   ]
  },
  {
   "id": "gfg:matrix-chain-multiplication0303",
   "title": "Matrix Chain Multiplication",
   "diff": "Hard",
   "url": "https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1",
   "site": "GFG",
   "nc150": false,
   "sec": "dp-interval",
   "pat": "Interval DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 31: DP (Part 3)",
     "o": 3105,
     "a": "MCM"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: MCM",
     "o": 4501,
     "a": "Matrix Chain Multiplication"
    }
   ],
   "note": "Learn it as the template that Burst Balloons builds on."
  },
  {
   "id": "lc:burst-balloons",
   "title": "Burst Balloons",
   "diff": "Hard",
   "num": 312,
   "url": "https://leetcode.com/problems/burst-balloons/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-interval",
   "pat": "Interval DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: MCM",
     "o": 4503,
     "a": "Burst Balloons"
    }
   ]
  },
  {
   "id": "lc:minimum-cost-to-cut-a-stick",
   "title": "Minimum Cost to Cut a Stick",
   "diff": "Hard",
   "num": 1547,
   "url": "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-interval",
   "pat": "Interval DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 31: DP (Part 3)",
     "o": 3103,
     "a": "Rod Cutting"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: MCM",
     "o": 4504,
     "a": "Min Cost to Cut a Stick"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Knapsack",
     "o": 4107,
     "a": "Rod Cutting DP"
    }
   ],
   "note": "Both sheets also call this 'Rod Cutting'. Classic rod cutting is an unbounded-knapsack problem; this one is interval DP."
  },
  {
   "id": "lc:minimum-score-triangulation-of-polygon",
   "title": "Minimum Score Triangulation of Polygon",
   "diff": "Medium",
   "num": 1039,
   "url": "https://leetcode.com/problems/minimum-score-triangulation-of-polygon/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-interval",
   "pat": "Interval DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Catalan",
     "o": 4305,
     "a": "Convex Polygons"
    }
   ],
   "note": "Apna's DP sheet linked an unrelated geometry problem; this is the polygon-triangulation DP it was going for."
  },
  {
   "id": "lc:strange-printer",
   "title": "Strange Printer",
   "diff": "Hard",
   "num": 664,
   "url": "https://leetcode.com/problems/strange-printer/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-interval",
   "pat": "Interval DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: MCM",
     "o": 4502,
     "a": "Strange Printer"
    }
   ]
  },
  {
   "id": "lc:remove-boxes",
   "title": "Remove Boxes",
   "diff": "Hard",
   "num": 546,
   "url": "https://leetcode.com/problems/remove-boxes/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-interval",
   "pat": "Interval DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: MCM",
     "o": 4506,
     "a": "Remove Boxes"
    }
   ]
  },
  {
   "id": "lc:best-time-to-buy-and-sell-stock-ii",
   "title": "Best Time to Buy and Sell Stock II",
   "diff": "Medium",
   "num": 122,
   "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-stocks",
   "pat": "State-machine DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 30: DP (Part 2)",
     "o": 3006,
     "a": "Buy & Sell Stocks II"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Stock DP",
     "o": 4601,
     "a": "Best Time to Buy and Sell Stock II"
    }
   ]
  },
  {
   "id": "lc:best-time-to-buy-and-sell-stock-with-cooldown",
   "title": "Best Time to Buy and Sell Stock with Cooldown",
   "diff": "Medium",
   "num": 309,
   "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "dp-stocks",
   "pat": "State-machine DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Stock DP",
     "o": 4602,
     "a": "Best Time to Buy and Sell Stock with Cooldown"
    }
   ]
  },
  {
   "id": "lc:best-time-to-buy-and-sell-stock-with-transaction-fee",
   "title": "Best Time to Buy and Sell Stock with Transaction Fee",
   "diff": "Medium",
   "num": 714,
   "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-stocks",
   "pat": "State-machine DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Stock DP",
     "o": 4603,
     "a": "Best Time to Buy and Sell Stock with Transaction Fee"
    }
   ]
  },
  {
   "id": "lc:best-time-to-buy-and-sell-stock-iii",
   "title": "Best Time to Buy and Sell Stock III",
   "diff": "Hard",
   "num": 123,
   "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-stocks",
   "pat": "State-machine DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Stock DP",
     "o": 4604,
     "a": "Best Time to Buy and Sell Stock III"
    }
   ]
  },
  {
   "id": "lc:best-time-to-buy-and-sell-stock-iv",
   "title": "Best Time to Buy and Sell Stock IV",
   "diff": "Hard",
   "num": 188,
   "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-stocks",
   "pat": "State-machine DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Stock DP",
     "o": 4605,
     "a": "Best Time to Buy and Sell Stock IV"
    }
   ],
   "note": "Learn the stock problems together: one state-machine template."
  },
  {
   "id": "lc:unique-binary-search-trees",
   "title": "Unique Binary Search Trees",
   "diff": "Medium",
   "num": 96,
   "url": "https://leetcode.com/problems/unique-binary-search-trees/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-misc",
   "pat": "Other DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 31: DP (Part 3)",
     "o": 3102,
     "a": "Unique BSTs"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Catalan",
     "o": 4302,
     "a": "Number of BSTs"
    }
   ],
   "note": "Catalan numbers."
  },
  {
   "id": "lc:house-robber-iii",
   "title": "House Robber III",
   "diff": "Medium",
   "num": 337,
   "url": "https://leetcode.com/problems/house-robber-iii/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-misc",
   "pat": "Other DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Miscellaneous",
     "o": 4701,
     "a": "House Robber III"
    }
   ],
   "note": "DP on trees."
  },
  {
   "id": "lc:partition-to-k-equal-sum-subsets",
   "title": "Partition to K Equal Sum Subsets",
   "diff": "Medium",
   "num": 698,
   "url": "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-misc",
   "pat": "Other DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Miscellaneous",
     "o": 4704,
     "a": "Partition to K Equal Sum Subsets"
    }
   ],
   "note": "Bitmask DP or backtracking."
  },
  {
   "id": "lc:matchsticks-to-square",
   "title": "Matchsticks to Square",
   "diff": "Medium",
   "num": 473,
   "url": "https://leetcode.com/problems/matchsticks-to-square/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-misc",
   "pat": "Other DP",
   "prio": "core",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Miscellaneous",
     "o": 4705,
     "a": "Matchsticks to Square"
    }
   ],
   "note": "Bitmask DP or backtracking."
  },
  {
   "id": "gfg:nth-catalan-number0817",
   "title": "Nth Catalan Number",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/nth-catalan-number0817/1",
   "site": "GFG",
   "nc150": false,
   "sec": "dp-misc",
   "pat": "Other DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 31: DP (Part 3)",
     "o": 3101,
     "a": "Nth Catalan"
    }
   ]
  },
  {
   "id": "lc:super-egg-drop",
   "title": "Super Egg Drop",
   "diff": "Hard",
   "num": 887,
   "url": "https://leetcode.com/problems/super-egg-drop/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-misc",
   "pat": "Other DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 32: DP (Part 4)",
     "o": 3205,
     "a": "Egg Dropping"
    },
    {
     "s": "Apna DP",
     "g": "DP sheet: Miscellaneous",
     "o": 4703,
     "a": "Super Egg Drop"
    }
   ]
  },
  {
   "id": "lc:numbers-at-most-n-given-digit-set",
   "title": "Numbers At Most N Given Digit Set",
   "diff": "Hard",
   "num": 902,
   "url": "https://leetcode.com/problems/numbers-at-most-n-given-digit-set/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-misc",
   "pat": "Other DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DP",
     "g": "DP sheet: Miscellaneous",
     "o": 4702,
     "a": "Numbers At Most N Given Digit Set"
    }
   ],
   "note": "Digit DP."
  },
  {
   "id": "lc:count-the-number-of-inversions",
   "title": "Count the Number of Inversions",
   "diff": "Hard",
   "num": 3193,
   "url": "https://leetcode.com/problems/count-the-number-of-inversions/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "dp-misc",
   "pat": "Other DP",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 10: Recursion & Backtracking",
     "o": 1005,
     "a": "Count Inversions 2"
    }
   ],
   "note": "Apna put this under backtracking as 'Count Inversions 2', but it's a hard DP problem."
  },
  {
   "id": "lc:assign-cookies",
   "title": "Assign Cookies",
   "diff": "Easy",
   "num": 455,
   "url": "https://leetcode.com/problems/assign-cookies/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 33: Greedy",
     "o": 3302,
     "a": "Assign Cookies"
    }
   ]
  },
  {
   "id": "lc:jump-game",
   "title": "Jump Game",
   "diff": "Medium",
   "num": 55,
   "url": "https://leetcode.com/problems/jump-game/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9015
    }
   ]
  },
  {
   "id": "lc:gas-station",
   "title": "Gas Station",
   "diff": "Medium",
   "num": 134,
   "url": "https://leetcode.com/problems/gas-station/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 15: Stacks & Queues (Part 3)",
     "o": 1504,
     "a": "Circular Tour / Gas Station"
    }
   ]
  },
  {
   "id": "lc:partition-labels",
   "title": "Partition Labels",
   "diff": "Medium",
   "num": 763,
   "url": "https://leetcode.com/problems/partition-labels/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9016
    }
   ]
  },
  {
   "id": "gfg:fractional-knapsack-1587115620",
   "title": "Fractional Knapsack",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
   "site": "GFG",
   "nc150": false,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 33: Greedy",
     "o": 3301,
     "a": "Fractional Knapsack"
    }
   ]
  },
  {
   "id": "gfg:-minimum-number-of-coins4426",
   "title": "Minimum Number of Coins (Indian Coins)",
   "diff": "Easy",
   "url": "https://www.geeksforgeeks.org/problems/-minimum-number-of-coins4426/1",
   "site": "GFG",
   "nc150": false,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 33: Greedy",
     "o": 3303,
     "a": "Indian Coins"
    }
   ]
  },
  {
   "id": "gfg:job-sequencing-problem--170647",
   "title": "Job Sequencing Problem",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/job-sequencing-problem--170647/1",
   "site": "GFG",
   "nc150": false,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 33: Greedy",
     "o": 3304,
     "a": "Job Scheduling"
    }
   ]
  },
  {
   "id": "lc:jump-game-ii",
   "title": "Jump Game II",
   "diff": "Medium",
   "num": 45,
   "url": "https://leetcode.com/problems/jump-game-ii/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9538
    }
   ]
  },
  {
   "id": "lc:hand-of-straights",
   "title": "Hand of Straights",
   "diff": "Medium",
   "num": 846,
   "url": "https://leetcode.com/problems/hand-of-straights/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9539
    }
   ]
  },
  {
   "id": "lc:merge-triplets-to-form-target-triplet",
   "title": "Merge Triplets to Form Target Triplet",
   "diff": "Medium",
   "num": 1899,
   "url": "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9540
    }
   ]
  },
  {
   "id": "lc:valid-parenthesis-string",
   "title": "Valid Parenthesis String",
   "diff": "Medium",
   "num": 678,
   "url": "https://leetcode.com/problems/valid-parenthesis-string/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "greedy",
   "pat": "Greedy",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9541
    }
   ]
  },
  {
   "id": "lc:merge-intervals",
   "title": "Merge Intervals",
   "diff": "Medium",
   "num": 56,
   "url": "https://leetcode.com/problems/merge-intervals/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "intervals",
   "pat": "Intervals",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 3: Array (Part 3)",
     "o": 304,
     "a": "Merge overlapping intervals"
    }
   ]
  },
  {
   "id": "lc:insert-interval",
   "title": "Insert Interval",
   "diff": "Medium",
   "num": 57,
   "url": "https://leetcode.com/problems/insert-interval/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "intervals",
   "pat": "Intervals",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9017
    }
   ]
  },
  {
   "id": "lc:non-overlapping-intervals",
   "title": "Non-overlapping Intervals",
   "diff": "Medium",
   "num": 435,
   "url": "https://leetcode.com/problems/non-overlapping-intervals/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "intervals",
   "pat": "Intervals",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9018
    }
   ]
  },
  {
   "id": "lc:meeting-rooms",
   "title": "Meeting Rooms 🔒",
   "diff": "Easy",
   "num": 252,
   "url": "https://www.lintcode.com/problem/920/",
   "alt": {
    "label": "LeetCode (Premium)",
    "url": "https://leetcode.com/problems/meeting-rooms/"
   },
   "site": "LintCode",
   "nc150": true,
   "sec": "intervals",
   "pat": "Intervals",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9019
    }
   ]
  },
  {
   "id": "lc:meeting-rooms-ii",
   "title": "Meeting Rooms II 🔒",
   "diff": "Medium",
   "num": 253,
   "url": "https://www.lintcode.com/problem/919/",
   "alt": {
    "label": "LeetCode (Premium)",
    "url": "https://leetcode.com/problems/meeting-rooms-ii/"
   },
   "site": "LintCode",
   "nc150": true,
   "sec": "intervals",
   "pat": "Intervals",
   "prio": "core",
   "src": [
    {
     "s": "Added",
     "g": "Added: missing essentials",
     "o": 9020
    }
   ]
  },
  {
   "id": "lc:maximum-length-of-pair-chain",
   "title": "Maximum Length of Pair Chain",
   "diff": "Medium",
   "num": 646,
   "url": "https://leetcode.com/problems/maximum-length-of-pair-chain/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "intervals",
   "pat": "Intervals",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 33: Greedy",
     "o": 3306,
     "a": "Max Length of Pair Chain"
    }
   ]
  },
  {
   "id": "gfg:activity-selection-1587115620",
   "title": "Activity Selection",
   "diff": "Medium",
   "url": "https://www.geeksforgeeks.org/problems/activity-selection-1587115620/1",
   "site": "GFG",
   "nc150": false,
   "sec": "intervals",
   "pat": "Intervals",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 33: Greedy",
     "o": 3305,
     "a": "Activity Selection"
    }
   ]
  },
  {
   "id": "lc:minimum-interval-to-include-each-query",
   "title": "Minimum Interval to Include Each Query",
   "diff": "Hard",
   "num": 1851,
   "url": "https://leetcode.com/problems/minimum-interval-to-include-each-query/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "intervals",
   "pat": "Intervals",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9542
    }
   ]
  },
  {
   "id": "lc:single-number",
   "title": "Single Number",
   "diff": "Easy",
   "num": 136,
   "url": "https://leetcode.com/problems/single-number/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Bit Manipulation",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 1: Array (Part 1)",
     "o": 102,
     "a": "Single Number"
    }
   ]
  },
  {
   "id": "lc:power-of-two",
   "title": "Power of Two",
   "diff": "Easy",
   "num": 231,
   "url": "https://leetcode.com/problems/power-of-two/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "math-bits",
   "pat": "Bit Manipulation",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 34: Miscellaneous",
     "o": 3403,
     "a": "Power of Two"
    }
   ]
  },
  {
   "id": "lc:powx-n",
   "title": "Pow(x, n)",
   "diff": "Medium",
   "num": 50,
   "url": "https://leetcode.com/problems/powx-n/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Math",
   "prio": "core",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 1: Array (Part 1)",
     "o": 104,
     "a": "Pow (x^n)"
    }
   ],
   "note": "Fast exponentiation."
  },
  {
   "id": "lc:find-xor-beauty-of-array",
   "title": "Find Xor-Beauty of Array",
   "diff": "Medium",
   "num": 2527,
   "url": "https://leetcode.com/problems/find-xor-beauty-of-array/",
   "site": "LeetCode",
   "nc150": false,
   "sec": "math-bits",
   "pat": "Bit Manipulation",
   "prio": "optional",
   "src": [
    {
     "s": "Apna DSA",
     "g": "Day 34: Miscellaneous",
     "o": 3404,
     "a": "XOR Beauty of Array"
    }
   ]
  },
  {
   "id": "lc:number-of-1-bits",
   "title": "Number of 1 Bits",
   "diff": "Easy",
   "num": 191,
   "url": "https://leetcode.com/problems/number-of-1-bits/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Bit Manipulation",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9543
    }
   ]
  },
  {
   "id": "lc:counting-bits",
   "title": "Counting Bits",
   "diff": "Easy",
   "num": 338,
   "url": "https://leetcode.com/problems/counting-bits/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Bit Manipulation",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9544
    }
   ]
  },
  {
   "id": "lc:reverse-bits",
   "title": "Reverse Bits",
   "diff": "Easy",
   "num": 190,
   "url": "https://leetcode.com/problems/reverse-bits/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Bit Manipulation",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9545
    }
   ]
  },
  {
   "id": "lc:missing-number",
   "title": "Missing Number",
   "diff": "Easy",
   "num": 268,
   "url": "https://leetcode.com/problems/missing-number/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Bit Manipulation",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9546
    }
   ]
  },
  {
   "id": "lc:sum-of-two-integers",
   "title": "Sum of Two Integers",
   "diff": "Medium",
   "num": 371,
   "url": "https://leetcode.com/problems/sum-of-two-integers/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Bit Manipulation",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9547
    }
   ]
  },
  {
   "id": "lc:reverse-integer",
   "title": "Reverse Integer",
   "diff": "Medium",
   "num": 7,
   "url": "https://leetcode.com/problems/reverse-integer/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Math",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9548
    }
   ]
  },
  {
   "id": "lc:happy-number",
   "title": "Happy Number",
   "diff": "Easy",
   "num": 202,
   "url": "https://leetcode.com/problems/happy-number/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Math",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9549
    }
   ]
  },
  {
   "id": "lc:plus-one",
   "title": "Plus One",
   "diff": "Easy",
   "num": 66,
   "url": "https://leetcode.com/problems/plus-one/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Math",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9550
    }
   ]
  },
  {
   "id": "lc:multiply-strings",
   "title": "Multiply Strings",
   "diff": "Medium",
   "num": 43,
   "url": "https://leetcode.com/problems/multiply-strings/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Math",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9551
    }
   ]
  },
  {
   "id": "lc:detect-squares",
   "title": "Detect Squares",
   "diff": "Medium",
   "num": 2013,
   "url": "https://leetcode.com/problems/detect-squares/",
   "site": "LeetCode",
   "nc150": true,
   "sec": "math-bits",
   "pat": "Design",
   "prio": "extra",
   "src": [
    {
     "s": "NeetCode 150",
     "g": "Added: NeetCode 150 extras",
     "o": 9552
    }
   ]
  }
 ]
};
