import java.util.HashMap;

/**
 * Represents a single node in the Product Trie.
 * Each node stores a map of child characters to child TrieNodes,
 * an end-of-word flag, and the original product name when a word ends here.
 */
public class TrieNode {
    HashMap<Character, TrieNode> children;
    boolean isEndOfWord;
    String productName; // Preserves original casing for display

    public TrieNode() {
        this.children = new HashMap<>();
        this.isEndOfWord = false;
        this.productName = null;
    }
}
