# Product Catalog Prefix Search Using Trie Data Structure

A beginner-friendly Data Structures & Algorithms (DSA) project demonstrating fast **prefix-based product search and autocomplete** using a **Trie (Prefix Tree)**.

> **Important Note:**  
> **Java (`JavaProject/`) is the primary DSA implementation** of this project.  
> **TrieSearch (`Website/`) is a separate interactive web demonstration** of the exact same Trie algorithm written in vanilla JavaScript (without array filtering, frameworks, or backend servers).

---

## Problem Analysis & Algorithm-Selection Justification

### Problem Statement
E-commerce and retail catalogs store thousands of product names. Users expect **instant autocomplete suggestions** as they type a prefix (e.g., typing `app` should immediately suggest `Apple AirPods`, `Apple iPhone 15`, `Apple MacBook Air`) regardless of letter casing, while preventing duplicate entries and supporting exact product verification.

### Why Trie (Prefix Tree) Over Alternatives?

| Approach | Prefix Search Time | Exact Search Time | Why / Why Not? |
| :--- | :--- | :--- | :--- |
| **Unsorted Array (Linear Scan)** | `O(N · L)` | `O(N · L)` | Scans every product on every keystroke; degrades linearly as catalog grows. |
| **Sorted Array + Binary Search** | `O(L log N + K)` | `O(L log N)` | Faster lookup, but inserting new products takes `O(N)` shifts. |
| **HashMap / HashSet** | `O(N · L)` | `O(L)` | Great for exact match, but cannot find all keys sharing a prefix without scanning all keys. |
| **Trie (Chosen)** | **`O(P + V)`** | **`O(L)`** | Lookup depends only on prefix length `P`, not total products `N`. Common prefixes are shared in memory, and dynamic insertions take `O(L)`. |

---

## Project Structure

```text
ProductCatalogTrie/
│
├── JavaProject/
│   ├── Main.java          # Console menu + 30 predefined products
│   ├── TrieNode.java      # Node with HashMap<Character, TrieNode> and isEndOfWord
│   └── ProductTrie.java   # Core Trie operations (insert, search, startsWith, etc.)
│
├── Website/
│   ├── index.html         # TrieSearch UI
│   ├── style.css          # Clean, responsive white & blue styling
│   └── script.js          # JavaScript Trie implementation & DOM logic
│
└── README.md
```

---

## Implemented Trie Operations

Both `ProductTrie.java` and `script.js` implement the following core methods:

1. `insert(productName)` — Inserts a product (case-insensitive traversal, preserves original casing, prevents duplicates and empty strings).
2. `search(productName)` — Checks if an exact product exists in the catalog.
3. `startsWith(prefix)` — Checks if any product begins with the given prefix.
4. `getSuggestions(prefix)` — Returns all matching product names using Trie traversal + DFS.
5. `countNodes()` — Counts the total number of nodes currently in the Trie.
6. `getSearchCost()` — Returns the number of characters traversed in the most recent search.

---

## Complexity Analysis

| Operation | Time Complexity | Explanation |
| :--- | :--- | :--- |
| **Insertion** | `O(L)` | Traverses or creates at most `L` nodes, where `L` is the length of the product name. |
| **Exact Search** | `O(L)` | Checks at most `L` character transitions from the root, independent of total catalog size `N`. |
| **Prefix Search** | `O(P + V)` | Traverses `P` characters to reach the prefix node, then visits `V` nodes in its subtree to collect suggestions. |
| **Space Complexity** | `O(T)` | Proportional to `T`, the total number of Trie nodes across all stored products (shared prefixes reduce redundant storage). |

### Variables & Limitations
- **`L`**: Length of the product name being inserted or searched.
- **`P`**: Length of the search prefix.
- **`V`**: Total number of nodes visited in the subtree beneath the prefix node during DFS collection.
- **`T`**: Total number of `TrieNode` objects allocated in memory.
- **Limitations**:
  - **Memory Overhead**: Each `TrieNode` stores a `HashMap` (Java) or `Map` (JS), which uses more memory per character than a flat array when strings share very few prefixes.
  - **Prefix-Only Matching**: A standard Trie matches from the start of the string (`app` matches `Apple iPhone 15`, not `iPhone Apple`). Substring matching requires additional indexing (e.g., suffix tries or inverted indexes).

---

## How to Run

### 1. Run the Java Console Application (Primary Implementation)

Make sure you have a **Java JDK** (JDK 8 or higher) installed.

```bash
cd ProductCatalogTrie/JavaProject
javac TrieNode.java ProductTrie.java Main.java
java Main
```

You will see the interactive menu:
1. Display Products
2. Add Product
3. Exact Search
4. Prefix Search
5. Trie Statistics
6. Exit

### 2. Run the Website Demonstration (`TrieSearch`)

No server or build tool is required:
1. Open `ProductCatalogTrie/Website/index.html` directly in any modern web browser (Chrome, Edge, Safari, Firefox).
2. Try typing prefixes like `app`, `sam`, `sony`, or `xyz` in the search bar, add new products, or test exact search.

---

## Input / Output Examples & Test Cases

| # | Test Case | Input | Expected Output |
| :--- | :--- | :--- | :--- |
| 1 | **Prefix Search (`app`)** | `app` | `Apple AirPods`, `Apple iPad Pro`, `Apple iPhone 15`, `Apple iPhone 16`, `Apple MacBook Air`, `Apple Watch Series 9` (Cost: `3`) |
| 2 | **Prefix Search (`sam`)** | `sam` | `Samsung Galaxy Buds`, `Samsung Galaxy S24`, `Samsung Galaxy Z Flip`, `Samsung Smart TV 55` (Cost: `3`) |
| 3 | **Non-existent Prefix** | `xyz` | `[]` — No matching products found (Cost: `1`) |
| 4 | **Case-Insensitive Search** | `APPLE` | Same 6 Apple products with original casing preserved (Cost: `5`) |
| 5 | **Exact Product Search** | `Apple iPhone 15` / `Apple` | `true` (Found, Cost: `15`) / `false` (Not Found, Cost: `5`) |
| 6 | **Add New Product** | `Apple MacBook Pro M3` | `true` — Inserted; Total Products increases by `1` |
| 7 | **Duplicate Prevention** | `apple iphone 15` | `false` — Rejected (case-insensitive duplicate) |
| 8 | **Empty / Whitespace Input** | `""` or `"   "` | Safely ignored; returns `false` / `[]` (Cost: `0`) |
| 9 | **Search with Spaces** | `"  Apple iPhone  "` | Trimmed to `apple iphone`; returns `Apple iPhone 15`, `Apple iPhone 16` |
| 10 | **Scale Test (1,000 items)** | `Product Item 0` .. `999`, query `product item 99` | `11` matches (`99`, `990`–`999`), Total Products: `1000`, Total Nodes: `1014` |
