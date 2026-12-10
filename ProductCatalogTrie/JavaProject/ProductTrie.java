import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;

/**
 * Trie (Prefix Tree) implementation for Product Catalog Prefix Search.
 * Supports case-insensitive search while preserving original product names.
 */
public class ProductTrie {
    private final TrieNode root;
    private int totalProducts;
    private int lastSearchCost;

    public ProductTrie() {
        this.root = new TrieNode();
        this.totalProducts = 0;
        this.lastSearchCost = 0;
    }

    /**
     * Inserts a product name into the Trie.
     * Normalizes to lowercase for traversal, preserves original casing for display,
     * and prevents duplicate or empty entries.
     *
     * @param productName The product name to insert.
     * @return true if inserted successfully, false if empty or duplicate.
     */
    public boolean insert(String productName) {
        if (productName == null) {
            return false;
        }

        String trimmedName = productName.trim();
        if (trimmedName.isEmpty()) {
            return false;
        }

        String normalized = trimmedName.toLowerCase();
        TrieNode current = root;

        for (int i = 0; i < normalized.length(); i++) {
            char ch = normalized.charAt(i);
            current.children.putIfAbsent(ch, new TrieNode());
            current = current.children.get(ch);
        }

        // Prevent duplicate products (case-insensitive)
        if (current.isEndOfWord) {
            return false;
        }

        current.isEndOfWord = true;
        current.productName = trimmedName;
        totalProducts++;
        return true;
    }

    /**
     * Performs an exact product search (case-insensitive).
     *
     * @param productName The exact product name to search for.
     * @return true if the exact product exists in the catalog, false otherwise.
     */
    public boolean search(String productName) {
        lastSearchCost = 0;
        if (productName == null) {
            return false;
        }

        String normalized = productName.trim().toLowerCase();
        if (normalized.isEmpty()) {
            return false;
        }

        TrieNode current = root;
        for (int i = 0; i < normalized.length(); i++) {
            char ch = normalized.charAt(i);
            lastSearchCost++;
            current = current.children.get(ch);
            if (current == null) {
                return false;
            }
        }

        return current.isEndOfWord;
    }

    /**
     * Checks whether any product in the Trie starts with the given prefix.
     *
     * @param prefix The prefix to check.
     * @return true if at least one product has this prefix, false otherwise.
     */
    public boolean startsWith(String prefix) {
        lastSearchCost = 0;
        if (prefix == null) {
            return false;
        }

        String normalized = prefix.trim().toLowerCase();
        if (normalized.isEmpty()) {
            return false;
        }

        return findNode(normalized) != null;
    }

    /**
     * Returns all product names matching the given prefix (case-insensitive).
     *
     * @param prefix The search prefix.
     * @return A sorted list of matching original product names.
     */
    public List<String> getSuggestions(String prefix) {
        lastSearchCost = 0;
        List<String> suggestions = new ArrayList<>();

        if (prefix == null) {
            return suggestions;
        }

        String normalized = prefix.trim().toLowerCase();
        if (normalized.isEmpty()) {
            return suggestions;
        }

        TrieNode prefixNode = findNode(normalized);
        if (prefixNode == null) {
            return suggestions;
        }

        collectProducts(prefixNode, suggestions);
        Collections.sort(suggestions, String.CASE_INSENSITIVE_ORDER);
        return suggestions;
    }

    /**
     * Counts the total number of nodes in the Trie (including the root node).
     *
     * @return Total TrieNode count.
     */
    public int countNodes() {
        return countNodesRecursive(root);
    }

    /**
     * Returns the number of characters traversed during the most recent
     * search(), startsWith(), or getSuggestions() call.
     *
     * @return Characters traversed in the last search operation.
     */
    public int getSearchCost() {
        return lastSearchCost;
    }

    /**
     * Returns the total number of unique products stored in the Trie.
     *
     * @return Total product count.
     */
    public int getTotalProducts() {
        return totalProducts;
    }

    /**
     * Returns all products stored in the Trie in alphabetical order.
     *
     * @return List of all product names.
     */
    public List<String> getAllProducts() {
        List<String> products = new ArrayList<>();
        collectProducts(root, products);
        Collections.sort(products, String.CASE_INSENSITIVE_ORDER);
        return products;
    }

    // Helper: Traverse to the node representing the normalized prefix
    private TrieNode findNode(String normalizedPrefix) {
        TrieNode current = root;
        for (int i = 0; i < normalizedPrefix.length(); i++) {
            char ch = normalizedPrefix.charAt(i);
            lastSearchCost++;
            current = current.children.get(ch);
            if (current == null) {
                return null;
            }
        }
        return current;
    }

    // Helper: Depth-First Search to collect all complete product names in a subtree
    private void collectProducts(TrieNode node, List<String> results) {
        if (node == null) {
            return;
        }
        if (node.isEndOfWord && node.productName != null) {
            results.add(node.productName);
        }
        for (Map.Entry<Character, TrieNode> entry : node.children.entrySet()) {
            collectProducts(entry.getValue(), results);
        }
    }

    // Helper: Recursively count all nodes in the Trie
    private int countNodesRecursive(TrieNode node) {
        if (node == null) {
            return 0;
        }
        int count = 1; // Count current node
        for (TrieNode child : node.children.values()) {
            count += countNodesRecursive(child);
        }
        return count;
    }
}
