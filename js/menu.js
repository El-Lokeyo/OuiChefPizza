// Oui Chef Pizza - Regular Menu Data
// Edit this file to update menu items, prices, and descriptions.
// Prices are plus tax (stated once per section on the page).

const MENU_DATA = {
  pizzas: {
    title: "Pizzas (12\")",
    taxNote: "Prices plus tax",
    items: [
      {
        name: "Margherita",
        price: 15,
        description: "San Marzano tomato sauce, fresh mozzarella, basil, sea salt, extra virgin olive oil"
      },
      {
        name: "Pepperoni",
        price: 16,
        description: "San Marzano tomato sauce, fresh mozzarella, pepperoni, Parmigiano Reggiano"
      },
      {
        name: "Pizza Bianca",
        price: 16,
        description: "Fresh mozzarella, whipped ricotta, prosciutto, arugula, balsamic glaze, Parmigiano Reggiano"
      },
      {
        name: "Hawaiian",
        price: 16,
        description: "San Marzano tomato sauce, fresh mozzarella, ham, pineapple"
      },
      {
        name: "La Mexicana",
        price: 16,
        description: "Fresh mozzarella, chorizo, refried beans, fresh jalapeños, white onion"
      },
      {
        name: "Al Pastor",
        price: 16,
        description: "San Marzano tomato sauce, fresh mozzarella, marinated pork, pineapple"
      },
      {
        name: "Chicken Vodka",
        price: 16,
        description: "Creamy vodka sauce, fresh mozzarella, grilled chicken, fresh basil, Parmesan cheese"
      },
      {
        name: "Meat Lover",
        price: 17,
        description: "San Marzano tomato sauce, fresh mozzarella, sweet Italian sausage, pepperoni, meatballs"
      }
    ]
  },
  pasta: {
    title: "Pasta",
    price: 11.99,
    taxNote: "Price plus tax",
    description: "Choose a pasta and a sauce. Extra toppings available.",
    pastas: ["Penne", "Fettuccine", "Rigatoni"],
    sauces: ["Vodka", "Alfredo", "Marinara", "Pesto"],
    toppings: [
      { name: "Fresh Meatballs", price: 5 },
      { name: "Chicken", price: 5 },
      { name: "Shrimp", price: 7 }
    ]
  },
  sandwiches: {
    title: "Sandwiches",
    taxNote: "Prices plus tax",
    items: [
      {
        name: "Mexican Smash Burger",
        price: 16,
        description: "Smashed beef, melted American cheese, caramelized onions, jalapeños, crispy pickles, lettuce, tomato, signature chiltepin mayo, toasted brioche bun"
      },
      {
        name: "Chorizo Sandwich",
        price: 16,
        description: "Mexican chorizo, creamy refried beans, crispy melted cheese, fresh avocado, pickled onions, lettuce, spicy mayo, toasted ciabatta"
      },
      {
        name: "Crispy Pesto Chicken Sandwich",
        price: 16,
        description: "Crispy breaded chicken, fresh mozzarella, tomato, onion, creamy pesto mayo, balsamic glaze, toasted ciabatta"
      }
    ]
  },
  wings: {
    title: "Wings",
    taxNote: "Price plus tax",
    items: [
      {
        name: "Crispy Chicken Wings",
        price: 11.99,
        description: "Tossed in your choice of hot sauce, BBQ, or mango habanero"
      }
    ]
  },
  sides: {
    title: "Sides & Specials",
    taxNote: "Prices plus tax",
    note: "Ask us about our rotating sides and daily specials. Availability may vary.",
    items: [
      { name: "Chicken Tenders and Fries", price: 12.99 },
      { name: "Fries", price: 7 },
      { name: "Mozzarella Sticks", price: 10.99 },
      { name: "Fried Pickles", price: 11.99 },
      { name: "Rice Balls", price: 10.50 },
      { name: "Chicken Caesar Salad", price: 13 }
    ]
  },
  desserts: {
    title: "Desserts",
    taxNote: "Prices plus tax",
    items: [
      {
        name: "Nutella Pizza",
        price: 16,
        description: "Nutella, strawberries, bananas, powdered sugar"
      },
      {
        name: "Mini Italian Cannolis",
        price: 6.50,
        description: "Crispy shells filled with creamy ricotta, drizzled with Nutella"
      },
      {
        name: "Mexican Street Churros",
        price: 10,
        description: "Golden churros, warm cinnamon sugar, whipped cream"
      }
    ]
  }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MENU_DATA;
}

// Browser global for client-side rendering
if (typeof window !== 'undefined') {
  window.MENU_DATA = MENU_DATA;
}
