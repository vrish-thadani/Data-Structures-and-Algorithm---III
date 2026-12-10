import java.util.List;
import java.util.Scanner;

/**
 * Console application for Product Catalog Prefix Search using Trie.
 * Preloads 30 dummy products and provides an interactive menu.
 */
public class Main {

    private static final String[] DUMMY_PRODUCTS = {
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
    };

    public static void main(String[] args) {
        ProductTrie trie = new ProductTrie();
        loadDummyProducts(trie);

        Scanner scanner = new Scanner(System.in);
        boolean running = true;

        System.out.println("====================================================");
        System.out.println("  PRODUCT CATALOG PREFIX SEARCH USING TRIE (JAVA)   ");
        System.out.println("====================================================");
        System.out.println("Loaded " + trie.getTotalProducts() + " products into the Trie.\n");

        while (running) {
            printMenu();
            System.out.print("Enter your choice (1-6): ");
            String choiceInput = scanner.nextLine().trim();

            switch (choiceInput) {
                case "1":
                    displayProducts(trie);
                    break;
                case "2":
                    addProduct(trie, scanner);
                    break;
                case "3":
                    exactSearch(trie, scanner);
                    break;
                case "4":
                    prefixSearch(trie, scanner);
                    break;
                case "5":
                    showStatistics(trie);
                    break;
                case "6":
                    running = false;
                    System.out.println("Exiting Product Catalog Search. Goodbye!");
                    break;
                default:
                    System.out.println("Invalid choice. Please enter a number between 1 and 6.\n");
            }
        }

        scanner.close();
    }

    private static void loadDummyProducts(ProductTrie trie) {
        for (String product : DUMMY_PRODUCTS) {
            trie.insert(product);
        }
    }

    private static void printMenu() {
        System.out.println("-------------------- MAIN MENU ---------------------");
        System.out.println("1. Display Products");
        System.out.println("2. Add Product");
        System.out.println("3. Exact Search");
        System.out.println("4. Prefix Search");
        System.out.println("5. Trie Statistics");
        System.out.println("6. Exit");
        System.out.println("----------------------------------------------------");
    }

    private static void displayProducts(ProductTrie trie) {
        List<String> products = trie.getAllProducts();
        System.out.println("\n--- Product Catalog (" + products.size() + " items) ---");
        for (int i = 0; i < products.size(); i++) {
            System.out.printf("%2d. %s%n", i + 1, products.get(i));
        }
        System.out.println();
    }

    private static void addProduct(ProductTrie trie, Scanner scanner) {
        System.out.print("\nEnter new product name: ");
        String name = scanner.nextLine();

        if (name.trim().isEmpty()) {
            System.out.println("Error: Product name cannot be empty.\n");
            return;
        }

        boolean added = trie.insert(name);
        if (added) {
            System.out.println("Success: \"" + name.trim() + "\" added to the catalog.\n");
        } else {
            System.out.println("Notice: \"" + name.trim() + "\" already exists in the catalog (duplicates prevented).\n");
        }
    }

    private static void exactSearch(ProductTrie trie, Scanner scanner) {
        System.out.print("\nEnter exact product name to search: ");
        String query = scanner.nextLine();

        if (query.trim().isEmpty()) {
            System.out.println("Error: Search query cannot be empty.\n");
            return;
        }

        boolean found = trie.search(query);
        int cost = trie.getSearchCost();

        if (found) {
            System.out.println("FOUND: Exact product \"" + query.trim() + "\" exists in the catalog.");
        } else {
            System.out.println("NOT FOUND: Exact product \"" + query.trim() + "\" is not in the catalog.");
        }
        System.out.println("Characters traversed: " + cost + "\n");
    }

    private static void prefixSearch(ProductTrie trie, Scanner scanner) {
        System.out.print("\nEnter prefix to search: ");
        String prefix = scanner.nextLine();

        if (prefix.trim().isEmpty()) {
            System.out.println("Error: Prefix cannot be empty.\n");
            return;
        }

        List<String> suggestions = trie.getSuggestions(prefix);
        int cost = trie.getSearchCost();

        System.out.println("\nSuggestions for \"" + prefix.trim() + "\" (" + suggestions.size() + " found):");
        if (suggestions.isEmpty()) {
            System.out.println("  No matching products found.");
        } else {
            for (String item : suggestions) {
                System.out.println("  - " + item);
            }
        }
        System.out.println("Characters traversed: " + cost + "\n");
    }

    private static void showStatistics(ProductTrie trie) {
        System.out.println("\n--- Trie Statistics ---");
        System.out.println("Total Products Stored : " + trie.getTotalProducts());
        System.out.println("Total Trie Nodes      : " + trie.countNodes());
        System.out.println("Last Search Cost      : " + trie.getSearchCost() + " character(s) traversed");
        System.out.println();
    }
}
