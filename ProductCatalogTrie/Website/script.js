/**
 * TrieNode & ProductTrie — JavaScript demonstration of the Java Trie DSA.
 * All prefix search, exact search, and autocomplete operations traverse the Trie
 * directly (no array filtering is used to simulate prefix search).
 */

class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
        this.productName = null; // Preserves original casing
    }
}

class ProductTrie {
    constructor() {
        this.root = new TrieNode();
        this.totalProducts = 0;
        this.lastSearchCost = 0;
    }

    /**
     * Inserts a product name into the Trie.
     * Returns true if added, false if empty or duplicate.
     */
    insert(productName) {
        if (typeof productName !== "string") return false;

        const trimmedName = productName.trim();
        if (trimmedName.length === 0) return false;

        const normalized = trimmedName.toLowerCase();
        let current = this.root;

        for (let i = 0; i < normalized.length; i++) {
            const ch = normalized[i];
            if (!current.children.has(ch)) {
                current.children.set(ch, new TrieNode());
            }
            current = current.children.get(ch);
        }

        if (current.isEndOfWord) {
            return false; // Prevent duplicate products
        }

        current.isEndOfWord = true;
        current.productName = trimmedName;
        this.totalProducts++;
        return true;
    }

    /**
     * Exact search (case-insensitive).
     */
    search(productName) {
        this.lastSearchCost = 0;
        if (typeof productName !== "string") return false;

        const normalized = productName.trim().toLowerCase();
        if (normalized.length === 0) return false;

        let current = this.root;
        for (let i = 0; i < normalized.length; i++) {
            const ch = normalized[i];
            this.lastSearchCost++;
            if (!current.children.has(ch)) {
                return false;
            }
            current = current.children.get(ch);
        }

        return current.isEndOfWord;
    }

    /**
     * Checks if any product starts with the given prefix.
     */
    startsWith(prefix) {
        this.lastSearchCost = 0;
        if (typeof prefix !== "string") return false;

        const normalized = prefix.trim().toLowerCase();
        if (normalized.length === 0) return false;

        return this._findNode(normalized) !== null;
    }

    /**
     * Returns all product names matching the given prefix via Trie traversal + DFS.
     */
    getSuggestions(prefix) {
        this.lastSearchCost = 0;
        const suggestions = [];

        if (typeof prefix !== "string") return suggestions;

        const normalized = prefix.trim().toLowerCase();
        if (normalized.length === 0) return suggestions;

        const prefixNode = this._findNode(normalized);
        if (!prefixNode) return suggestions;

        this._collectProducts(prefixNode, suggestions);
        suggestions.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
        return suggestions;
    }

    /**
     * Counts total TrieNodes in the Trie (including root).
     */
    countNodes() {
        const countRecursive = (node) => {
            if (!node) return 0;
            let count = 1;
            for (const child of node.children.values()) {
                count += countRecursive(child);
            }
            return count;
        };
        return countRecursive(this.root);
    }

    /**
     * Returns characters traversed in the last search operation.
     */
    getSearchCost() {
        return this.lastSearchCost;
    }

    /**
     * Returns all stored products in alphabetical order.
     */
    getAllProducts() {
        const products = [];
        this._collectProducts(this.root, products);
        products.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
        return products;
    }

    _findNode(normalizedPrefix) {
        let current = this.root;
        for (let i = 0; i < normalizedPrefix.length; i++) {
            const ch = normalizedPrefix[i];
            this.lastSearchCost++;
            if (!current.children.has(ch)) {
                return null;
            }
            current = current.children.get(ch);
        }
        return current;
    }

    _collectProducts(node, results) {
        if (!node) return;
        if (node.isEndOfWord && node.productName) {
            results.push(node.productName);
        }
        for (const child of node.children.values()) {
            this._collectProducts(child, results);
        }
    }
}

// 30 predefined dummy products (matching Java Main.java)
const DUMMY_PRODUCTS = [
    "Apple iPhone 15",
    "Apple iPhone 16",
    "Apple MacBook Air",
    "Apple AirPods",
    "Apple iPad Pro",
    "Apple Watch Series 9",
    "Samsung Galaxy S24",
    "Samsung Galaxy Z Flip",
    "Samsung Smart TV 55",
    "Samsung Galaxy Buds",
    "Sony WH-1000XM5 Headphones",
    "Sony PlayStation 5",
    "Sony Bravia OLED TV",
    "Dell XPS 13 Laptop",
    "Dell UltraSharp Monitor",
    "HP Spectre x360",
    "HP LaserJet Printer",
    "Lenovo ThinkPad X1",
    "Asus ROG Gaming Laptop",
    "Logitech MX Master 3S",
    "Logitech Mechanical Keyboard",
    "Nike Air Max 270",
    "Nike Running Shoes",
    "Adidas Ultraboost",
    "Puma Sports Jacket",
    "Canon EOS R50 Camera",
    "Bose QuietComfort Ultra",
    "JBL Flip 6 Speaker",
    "Kindle Paperwhite",
    "Nintendo Switch OLED"
];

// Initialize Trie and populate dummy products
const productTrie = new ProductTrie();
DUMMY_PRODUCTS.forEach((product) => productTrie.insert(product));

// DOM Elements (guarded for browser environment)
if (typeof document !== "undefined") {
    const prefixInput = document.getElementById("prefixInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const autocompleteList = document.getElementById("autocompleteList");
    const productGrid = document.getElementById("productGrid");
    const catalogSubtitle = document.getElementById("catalogSubtitle");

    const statTotalProducts = document.getElementById("statTotalProducts");
    const statTotalNodes = document.getElementById("statTotalNodes");
    const statSearchCost = document.getElementById("statSearchCost");
    const statMatchingProducts = document.getElementById("statMatchingProducts");

    const addProductForm = document.getElementById("addProductForm");
    const newProductInput = document.getElementById("newProductInput");
    const addProductFeedback = document.getElementById("addProductFeedback");

    const exactSearchForm = document.getElementById("exactSearchForm");
    const exactSearchInput = document.getElementById("exactSearchInput");
    const exactSearchFeedback = document.getElementById("exactSearchFeedback");

    const quickChips = document.querySelectorAll(".chip");

    function updateStats(matchingCount) {
        statTotalProducts.textContent = productTrie.totalProducts;
        statTotalNodes.textContent = productTrie.countNodes();
        statSearchCost.textContent = productTrie.getSearchCost();
        statMatchingProducts.textContent = matchingCount;
    }

    function renderCatalog(products, activeQuery) {
        productGrid.innerHTML = "";

        if (activeQuery && activeQuery.trim().length > 0) {
            catalogSubtitle.textContent = `Showing ${products.length} matching product(s) for "${activeQuery.trim()}"`;
        } else {
            catalogSubtitle.textContent = `Showing all ${products.length} products stored in the Trie`;
        }

        if (products.length === 0) {
            const emptyDiv = document.createElement("div");
            emptyDiv.className = "empty-state";
            emptyDiv.textContent = `No products found matching "${activeQuery.trim()}".`;
            productGrid.appendChild(emptyDiv);
            return;
        }

        products.forEach((name) => {
            const card = document.createElement("div");
            card.className = "product-card";

            const avatar = document.createElement("div");
            avatar.className = "product-avatar";
            avatar.textContent = name.charAt(0).toUpperCase();

            const info = document.createElement("div");
            info.className = "product-info";

            const title = document.createElement("h3");
            title.textContent = name;

            const badge = document.createElement("span");
            badge.className = "product-badge";
            badge.textContent = "Stored in Trie";

            info.appendChild(title);
            info.appendChild(badge);
            card.appendChild(avatar);
            card.appendChild(info);
            productGrid.appendChild(card);
        });
    }

    function renderAutocomplete(suggestions, rawQuery) {
        const trimmed = rawQuery.trim();
        autocompleteList.innerHTML = "";

        if (trimmed.length === 0) {
            autocompleteList.classList.add("hidden");
            return;
        }

        if (suggestions.length === 0) {
            const emptyItem = document.createElement("li");
            emptyItem.className = "autocomplete-empty";
            emptyItem.textContent = `No suggestions for "${trimmed}"`;
            autocompleteList.appendChild(emptyItem);
            autocompleteList.classList.remove("hidden");
            return;
        }

        suggestions.slice(0, 8).forEach((item) => {
            const li = document.createElement("li");
            li.className = "autocomplete-item";
            li.setAttribute("role", "option");

            const matchSpan = document.createElement("span");
            const prefixLen = trimmed.length;
            const matchedPart = document.createElement("span");
            matchedPart.className = "autocomplete-match";
            matchedPart.textContent = item.slice(0, prefixLen);

            const restPart = document.createTextNode(item.slice(prefixLen));
            matchSpan.appendChild(matchedPart);
            matchSpan.appendChild(restPart);

            li.appendChild(matchSpan);
            li.addEventListener("click", () => {
                prefixInput.value = item;
                autocompleteList.classList.add("hidden");
                handlePrefixSearch();
            });

            autocompleteList.appendChild(li);
        });

        autocompleteList.classList.remove("hidden");
    }

    function handlePrefixSearch() {
        const query = prefixInput.value;
        const trimmed = query.trim();

        if (trimmed.length === 0) {
            clearSearchBtn.classList.add("hidden");
            productTrie.lastSearchCost = 0;
            const allProducts = productTrie.getAllProducts();
            renderCatalog(allProducts, "");
            renderAutocomplete([], "");
            updateStats(allProducts.length);
            return;
        }

        clearSearchBtn.classList.remove("hidden");
        const suggestions = productTrie.getSuggestions(trimmed);
        renderCatalog(suggestions, trimmed);
        renderAutocomplete(suggestions, trimmed);
        updateStats(suggestions.length);
    }

    prefixInput.addEventListener("input", handlePrefixSearch);

    clearSearchBtn.addEventListener("click", () => {
        prefixInput.value = "";
        handlePrefixSearch();
        prefixInput.focus();
    });

    // Hide autocomplete dropdown when clicking outside
    document.addEventListener("click", (event) => {
        if (!event.target.closest(".search-wrapper")) {
            autocompleteList.classList.add("hidden");
        }
    });

    // Quick prefix buttons
    quickChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            prefixInput.value = chip.dataset.prefix;
            handlePrefixSearch();
            prefixInput.focus();
        });
    });

    // Add Product Form
    addProductForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = newProductInput.value;
        const trimmed = name.trim();

        if (trimmed.length === 0) {
            addProductFeedback.textContent = "Please enter a valid product name.";
            addProductFeedback.className = "feedback-msg feedback-error";
            return;
        }

        const inserted = productTrie.insert(trimmed);
        if (inserted) {
            addProductFeedback.textContent = `"${trimmed}" added to the catalog.`;
            addProductFeedback.className = "feedback-msg feedback-success";
            newProductInput.value = "";
            handlePrefixSearch();
        } else {
            addProductFeedback.textContent = `"${trimmed}" already exists (duplicates prevented).`;
            addProductFeedback.className = "feedback-msg feedback-error";
        }
    });

    // Exact Search Form
    exactSearchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = exactSearchInput.value;
        const trimmed = query.trim();

        if (trimmed.length === 0) {
            exactSearchFeedback.textContent = "Please enter a product name to search.";
            exactSearchFeedback.className = "feedback-msg feedback-error";
            return;
        }

        const found = productTrie.search(trimmed);
        const cost = productTrie.getSearchCost();
        statSearchCost.textContent = cost;

        if (found) {
            exactSearchFeedback.textContent = `FOUND: "${trimmed}" exists in the catalog (${cost} characters traversed).`;
            exactSearchFeedback.className = "feedback-msg feedback-success";
        } else {
            exactSearchFeedback.textContent = `NOT FOUND: "${trimmed}" is not in the catalog (${cost} characters traversed).`;
            exactSearchFeedback.className = "feedback-msg feedback-error";
        }
    });

    // Initial render
    handlePrefixSearch();
}
