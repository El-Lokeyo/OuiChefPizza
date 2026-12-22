// Oui Chef Pizza - Catering Menu Data
// Edit this file to update catering packages, prices, and descriptions.
// Prices are plus tax (stated once per section on the page).

const CATERING_DATA = {
  intro: "Let Oui Chef bring the flavor to your next celebration. Hand-crafted pizzas, fresh pasta, and sweet treats your guests will be talking about long after the party. Perfect for weddings, birthdays, corporate events, and special gatherings.",
  smallEvent: {
    title: "Smaller event?",
    guestLimit: 40,
    pricePerPerson: 35
  },
  diningPackage: {
    name: "Dining Package",
    price: 1550,
    taxNote: "Price plus tax",
    details: [
      "2 hours of service",
      "Serves up to 60 people",
      "4 pizzas of your choice",
      "1 pasta: penne, rigatoni, or fettuccine",
      "Sauce choices: vodka, Alfredo, marinara, pesto, or garlic oil",
      "1 salad: mixed greens or Caesar",
      "Freshly baked garlic bread",
      "Dessert: Nutella pizza, cannolis, or a fruit platter",
      "1 hour and 30 minutes for pizzas and the main meal",
      "30 minutes for dessert"
    ]
  },
  pizzaPackage: {
    name: "Pizza Package",
    price: 1550,
    image: "images/catering-pizza-spread.webp",
    imageAlt: "Eight Oui Chef pizzas lined up on a serving counter under a lit-up PIZZA sign",
    taxNote: "Price plus tax",
    details: [
      "6 pizzas of your choice",
      "Optional dessert: a Nutella pizza as your 7th pie, cannolis, or a fruit platter",
      "2 hours of service",
      "Serves up to 60 people",
      "1 hour and 30 minutes for pizzas and the main meal",
      "30 minutes for dessert"
    ]
  },
  pizzaOptions: {
    title: "Catering Pizza Options",
    note: "Select from these pizzas for the Dining Package (4 pizzas) or Pizza Package (6 pizzas).",
    items: [
      { name: "Pepperoni", description: "San Marzano tomato sauce, fresh mozzarella, pepperoni, spicy honey drizzle" },
      { name: "Funghi", description: "Ricotta, mozzarella, sautéed mushrooms, caramelized onions, spinach, truffle oil" },
      { name: "Margherita", description: "Fresh mozzarella, basil, olive oil, sea salt, San Marzano tomato sauce" },
      { name: "Chicken Pastor", description: "Adobo-marinated chicken, caramelized pineapple, white onions" },
      { name: "Bianca", description: "Ricotta, mozzarella, prosciutto, arugula, balsamic glaze" },
      { name: "Roasted Corn", description: "Roasted corn, bacon, caramelized onions, mozzarella, spicy mayo" },
      { name: "Pulled Pork", description: "Pulled pork, barbecue sauce, fresh mozzarella, red onions, pickles" },
      { name: "Sausage, Peppers & Onions", description: "Italian sausage, sautéed bell peppers, caramelized onions, mozzarella" },
      { name: "Dulce Picante", description: "Pesto, charred pepperoni, hot sausage, mozzarella, spicy honey" },
      { name: "Roasted Brussels Sprouts", description: "Roasted Brussels sprouts, grilled chicken, fresh mozzarella, roasted garlic sauce" },
      { name: "Chorizo Chipotle", description: "Mexican chorizo, creamy chipotle sauce, white onions, fresh jalapeños" },
      { name: "Meat Lover's", description: "Mozzarella, meatballs, sausage, pepperoni" },
      { name: "Pesto", description: "Pesto, mozzarella, fire-roasted tomatoes, red onions, balsamic glaze" },
      { name: "Fig", description: "Fig jam, fresh mozzarella, prosciutto, fresh arugula, fig glaze" },
      { name: "Chicken Vodka", description: "Vodka sauce, mozzarella, chicken, chili flakes, basil, Parmesan" },
      { name: "Diavola", description: "Spicy soppressata, red onions, San Marzano tomato, fresh mozzarella, creamy stracciatella, fresh basil, hot honey" },
      { name: "Bacon Ranch", description: "Fire-roasted tomatoes, fresh mozzarella, bacon, pickled onions, ranch" },
      { name: "Vegetarian", description: "San Marzano tomato, fresh mozzarella, roasted zucchini, fresh spinach, mushrooms, cherry tomatoes" },
      { name: "Pesto Mortadella", description: "Pesto sauce, fresh mozzarella, cherry tomatoes, toasted pistachios" }
    ]
  },
  desserts: {
    title: "Catering Desserts",
    items: [
      { name: "Nutella Pizza", description: "Nutella, strawberries, bananas, powdered sugar" },
      { name: "Mini Italian Cannolis", description: "Crispy cannoli shells filled with creamy ricotta, drizzled with Nutella" },
      { name: "Fruit Platter", description: "A colorful platter of fresh seasonal fruit" }
    ]
  },
  pastaTrays: {
    title: "Pasta Trays",
    taxNote: "Prices plus tax",
    options: [
      { name: "Full Tray", price: 80, description: "Perfect for larger gatherings" },
      { name: "Half Tray", price: 45, description: "Ideal for smaller groups" }
    ],
    pastas: ["Penne", "Fettuccine", "Rigatoni"],
    sauces: ["Vodka", "Alfredo", "Marinara", "Pesto"],
    toppings: [
      { name: "Fresh Meatballs", price: null },
      { name: "Chicken", price: null }
    ],
    toppingsNote: "Extra toppings (fresh meatballs, chicken) are available for an added cost. Ask us for pricing."
  },
  caesarSalad: {
    title: "Caesar Salad",
    price: 65,
    taxNote: "Price plus tax",
    description: "Caesar salad with garlic croutons and creamy Caesar dressing"
  },
  cta: {
    title: "Book now and make your event unforgettable!",
    phone: "973-563-4696",
    email: "Ouichefpizza1@gmail.com",
    emailSubject: "Catering Inquiry",
    emailBody: "Hi Oui Chef Pizza,\n\nI'm interested in catering for an event. Please provide details:\n\n- Date:\n- Location:\n- Guest count:\n- Package (Dining Package / Pizza Package / Pasta Trays / Caesar Salad):\n\nThanks!"
  }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CATERING_DATA;
}

// Browser global for client-side rendering
if (typeof window !== 'undefined') {
  window.CATERING_DATA = CATERING_DATA;
}