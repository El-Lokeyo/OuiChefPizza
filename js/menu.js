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
        image: "images/menu/margherita.webp",
        price: 15,
        description: "San Marzano tomato sauce, fresh mozzarella, basil, sea salt, extra virgin olive oil"
      },
      {
        name: "Pepperoni",
        image: "images/menu/pepperoni.webp",
        price: 16,
        description: "San Marzano tomato sauce, fresh mozzarella, pepperoni, Parmigiano Reggiano"
      },
      {
        name: "Pizza Bianca",
        image: "images/menu/pizza-bianca.webp",
        price: 16,
        description: "Fresh mozzarella, whipped ricotta, prosciutto, arugula, balsamic glaze, Parmigiano Reggiano"
      },
      {
        name: "Hawaiian",
        image: "images/menu/hawaiian.webp",
        price: 16,
        description: "San Marzano tomato sauce, fresh mozzarella, ham, pineapple"
      },
      {
        name: "La Mexicana",
        image: "images/menu/la-mexicana.webp",
        price: 16,
        description: "Fresh mozzarella, chorizo, refried beans, fresh jalapeños, white onion"
      },
      {
        name: "Al Pastor",
        image: "images/menu/al-pastor.webp",
        price: 16,
        description: "San Marzano tomato sauce, fresh mozzarella, marinated pork, pineapple"
      },
      {
        name: "Chicken Vodka",
        image: "images/menu/chicken-vodka.webp",
        price: 16,
        description: "Creamy vodka sauce, fresh mozzarella, grilled chicken, fresh basil, Parmesan cheese"
      },
      {
        name: "Meat Lover's",
        image: "images/menu/meat-lover.webp",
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
    images: {
      pastas: "images/menu/pasta.webp",
      sauces: "images/menu/pasta-sauce.webp",
      toppings: "images/menu/pasta-toppings.webp"
    },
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
        image: "images/menu/smash-burger.webp",
        price: 16,
        description: "Smashed beef, melted American cheese, caramelized onions, jalapeños, crispy pickles, lettuce, tomato, signature chiltepin mayo, toasted brioche bun"
      },
      {
        name: "Chorizo Sandwich",
        image: "images/menu/chorizo-sandwich.webp",
        price: 16,
        description: "Mexican chorizo, creamy refried beans, crispy melted cheese, fresh avocado, pickled onions, lettuce, spicy mayo, toasted ciabatta"
      },
      {
        name: "Crispy Pesto Chicken Sandwich",
        image: "images/menu/pesto-chicken-sandwich.webp",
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
        image: "images/menu/chicken-wings.webp",
        price: 11.99,
        description: "Tossed in your choice of sauce:",
        flavors: [
          { name: "Buffalo Hot Sauce", icon: "🔥", note: "Hot & tangy" },
          { name: "BBQ", icon: "🍖", note: "Sweet & smoky" },
          { name: "Mango Habanero", icon: "🥭🌶️", note: "Sweet heat" }
        ]
      }
    ]
  },
  sides: {
    title: "Sides & Specials",
    taxNote: "Prices plus tax",
    note: "Ask us about our rotating sides and daily specials. Availability may vary.",
    items: [
      { name: "Chicken Tenders and Fries", image: "images/menu/chicken-tenders-fries.webp", price: 12.99 },
      { name: "Fries", image: "images/menu/fries.webp", price: 7 },
      { name: "Mozzarella Sticks", image: "images/menu/mozzarella-sticks.webp", price: 10.99 },
      { name: "Fried Pickles", image: "images/menu/fried-pickles.webp", price: 11.99 },
      { name: "Rice Balls", image: "images/menu/rice-balls.webp", price: 10.50 },
      { name: "Chicken Caesar Salad", image: "images/menu/chicken-caesar-salad.webp", price: 13 }
    ]
  },
  desserts: {
    title: "Desserts",
    taxNote: "Prices plus tax",
    items: [
      {
        name: "Nutella Pizza",
        image: "images/menu/nutella-pizza.webp",
        price: 16,
        description: "Nutella, strawberries, bananas, powdered sugar"
      },
      {
        name: "Mini Italian Cannolis",
        image: "images/menu/cannolis.webp",
        price: 6.50,
        description: "Crispy shells filled with creamy ricotta, drizzled with Nutella"
      },
      {
        name: "Mexican Street Churros",
        image: "images/menu/churros.webp",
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
