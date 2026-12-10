# Data-Structures-and-Algorithm---III

<img width="1212" height="756" alt="Screenshot 2026-12-11 at 3 44 57 AM" src="https://github.com/user-attachments/assets/8a268676-35f6-4ddb-a0db-9e407a52d8bf" />
<img width="1213" height="764" alt="Screenshot 2026-12-11 at 3 44 22 AM" src="https://github.com/user-attachments/assets/06973152-391e-4d15-bd6e-905f92bfb141" />
<img width="1214" height="756" alt="Screenshot 2026-12-11 at 3 44 33 AM" src="https://github.com/user-attachments/assets/4006fe7f-7fc3-4afb-8280-c0f6287ef650" />
<img width="1210" height="749" alt="Screenshot 2026-12-11 at 3 45 24 AM" src="https://github.com/user-attachments/assets/923f29e5-6395-42ef-9238-630e4c3596a8" />
## Product Catalog Prefix Search Using Trie Data Structure

A beginner-friendly, well-structured Data Structures & Algorithms (DSA) project demonstrating fast **prefix-based product search and autocomplete** using a **Trie (Prefix Tree)**.

> **Note:**  
> - **`ProductCatalogTrie/JavaProject/`** is the **primary DSA implementation** written in core Java.  
> - **`ProductCatalogTrie/Website/` (`TrieSearch`)** is a **separate interactive web demonstration** implementing the exact same Trie algorithm in vanilla JavaScript (without array filtering, external libraries, or frameworks).

---

## Expected Outcomes

- Build a product-name **Trie** using `HashMap` child pointers and an `isEndOfWord` flag.
- Implement real-time **prefix suggestions** via Trie traversal + Depth-First Search (DFS).
- Handle **case normalization** (case-insensitive search while preserving original product casing).
- Measure **Trie node count** (`countNodes()`) and **lookup cost** (`getSearchCost()`).

---

## Problem Analysis & Algorithm-Selection Justification

### Problem Statement
E-commerce and retail catalogs store thousands of product names. Users expect **instant autocomplete suggestions** as they type a prefix (e.g., typing `app` immediately suggests `Apple AirPods`, `Apple iPhone 15`, `Apple MacBook Air`) regardless of letter casing, while preventing duplicate entries and supporting exact product verification.

### Why Trie (Prefix Tree) Over Alternatives?

| Approach | Prefix Search Time | Exact Search Time | Why / Why Not? |
| :--- | :--- | :--- | :--- |
| **Unsorted Array (Linear Scan)** | `O(N · L)` | `O(N · L)` | Scans every product on every keystroke; degrades linearly as the catalog grows. |
| **Sorted Array + Binary Search** | `O(L log N + K)` | `O(L log N)` | Fast lookup, but inserting new products requires `O(N)` element shifts. |
| **HashMap / HashSet** | `O(N · L)` | `O(L)` | Fast for exact lookup, but cannot find all keys sharing a prefix without scanning every key. |
| **Trie (Chosen)** | **`O(P + V)`** | **`O(L)`** | Lookup depends only on prefix length `P`, not catalog size `N`. Shared prefixes save redundant path storage, and insertions take `O(L)`. |

---

## Repository Structure

```text
Data-Structures-and-Algorithm---III/
├── README.md
└── ProductCatalogTrie/
    ├── README.md
    ├── JavaProject/
    │   ├── Main.java          # Console menu (1–6) + 30 predefined dummy products
    │   ├── TrieNode.java      # Node with HashMap<Character, TrieNode> and isEndOfWord
    │   └── ProductTrie.java   # Core Trie operations
    └── Website/
        ├── index.html         # TrieSearch UI + visual Trie diagram (APPLE, APPLICATION, APPLY)
        ├── style.css          # Responsive white & blue styling
        └── script.js          # Standalone JavaScript Trie implementation & UI logic
```

---

## Core Trie Operations

Implemented identically in [`ProductTrie.java`](ProductCatalogTrie/JavaProject/ProductTrie.java) and [`script.js`](ProductCatalogTrie/Website/script.js):

1. `insert(productName)` — Inserts a product (case-insensitive path, preserves original casing, prevents duplicates and empty/whitespace inputs).
2. `search(productName)` — Checks if an exact product exists in the catalog.
3. `startsWith(prefix)` — Checks whether any product starts with the given prefix.
4. `getSuggestions(prefix)` — Returns all matching product names using Trie traversal + DFS.
5. `countNodes()` — Counts the total number of `TrieNode`s in the Trie.
6. `getSearchCost()` — Returns the number of characters traversed in the most recent search.

---

## Time & Space Complexity Analysis

| Operation | Complexity | Explanation |
| :--- | :--- | :--- |
| **Insertion** | `O(L)` | Traverses or creates at most `L` nodes, where `L` is the product name length. |
| **Exact Search** | `O(L)` | Follows at most `L` character edges from the root, independent of catalog size `N`. |
| **Prefix Search** | `O(P + V)` | Traverses `P` prefix characters, then visits `V` nodes in the prefix subtree to collect suggestions. |
| **Space Complexity** | `O(T)` | Proportional to `T`, the total number of Trie nodes across all stored products. |

### Limitations
- **Memory Overhead:** Each `TrieNode` allocates a `HashMap` (Java) or `Map` (JS), which uses more memory per character than flat strings when products share few prefixes.
- **Prefix-Only Matching:** A standard Trie matches from the beginning of a product name (`app` matches `Apple iPhone 15`, not `iPhone Apple`). Substring matching would require a suffix Trie or inverted index.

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

---

## How to Run

### 1. Java Console Application (Primary Implementation)
Requires Java JDK 8 or higher:

```bash
cd ProductCatalogTrie/JavaProject
javac TrieNode.java ProductTrie.java Main.java
java Main
```

### 2. Website Demonstration (`TrieSearch`)
No server or build step required — open [`ProductCatalogTrie/Website/index.html`](ProductCatalogTrie/Website/index.html) directly in any modern browser.
