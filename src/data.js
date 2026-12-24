export const MENU = {
    Breakfast: [
        "Vegetable Palav",
        "Parota",
        "Pundi (Steamed Rice Dumplings)",
        "Semige (Rice Noodles)",
        "Kalthappa",
        "Mangalorean Sweet Buns",
        "Neer Dosa",
        "Banana Podi",
        "Sambar",
    ],
    "Lunch: Mane Oota Meals": [
        "Traditional Rice Meal",
        "Ganji Oota",
        "Veg Meals",
        "Fish Meals",
        "Chicken Meals",
    ],
    "Mangalorean Specials": [
        "Chicken Biryani",
        "Chicken Pulimunchi",
        "Fish Curry",
        "Fish Fry",
        "Tawa Fish Fry",
        "Chicken Kabab",
        "Egg Omelette",
    ],
    "Hot Beverages": ["Tea", "Filter Coffee", "Horlicks"],
    "Cold Beverages": [
        "Fresh Lime Soda",
        "Pista Milk",
        "Mineral Water",
        "Soft Drinks",
    ],
    "Chef's Specials": [
        "Neer Dosa + Chicken Pulimunchi",
        "Pundi + Chicken Pulimunchi",
        "Kalthappa + Fish Curry",
        "Fish Meals",
    ],
    "Optional Add-ons": ["Chicken Pulimunchi", "Egg Curry"],
};
// PRICES: add as 'Item name':'₹80'. Names must match MENU exactly.
export const PRICES = {
    // Breakfast
    "Vegetable Palav": "₹40",
    Parota: "₹40",
    "Pundi (Steamed Rice Dumplings)": "₹40",
    "Semige (Rice Noodles)": "₹40",
    Kalthappa: "₹40",
    "Mangalorean Sweet Buns": "₹20",
    "Neer Dosa": "₹40",
    "Banana Podi": "₹15",
    Sambar: "₹20",

    // Lunch: Mane Oota Meals
    "Traditional Rice Meal": "₹50",
    "Ganji Oota": "₹50",
    "Veg Meals": "₹50",
    "Fish Meals": "₹50",
    "Chicken Meals": "₹50",

    // Mangalorean Specials
    "Chicken Biryani": "₹170",
    "Chicken Pulimunchi": "₹70",
    "Fish Curry": "₹30",
    "Fish Fry": "₹30 onwards",
    "Tawa Fish Fry": "₹50 onwards",
    "Chicken Kabab": "₹20 per piece",
    "Egg Omelette": "₹20",

    // Hot Beverages
    Tea: "₹20",
    "Filter Coffee": "₹20",
    Horlicks: "₹20",

    // Cold Beverages
    "Fresh Lime Soda": "₹20",
    "Pista Milk": "₹20",
    "Mineral Water": "₹20",
    "Soft Drinks": "₹20",

    // Chef's Specials
    "Neer Dosa + Chicken Pulimunchi": "₹90",
    "Pundi + Chicken Pulimunchi": "₹90",
    "Kalthappa + Fish Curry": "₹50",

    // Optional Add-ons
    "Egg Curry": "₹40",
};
// PHOTOS: category preview photos in public/images
export const PHOTOS = {
    Breakfast: "/images/parota.jpg",
    "Lunch: Mane Oota Meals": "/images/fish-meals.jpg",
    "Mangalorean Specials": "/images/chicken-kabab.jpg",
    "Hot Beverages": "/images/tea.jpg",
    "Cold Beverages": "/images/tea.jpg",
    "Chef's Specials": "/images/neer-dosa-chicken-pulimunchi.jpg",
};
export const DISH_PHOTOS = {
    "Vegetable Palav": "/images/palav.jpg",
    Parota: "/images/parota.jpg",
    "Semige (Rice Noodles)": "/images/semige.jpg",
    "Mangalorean Sweet Buns": "/images/sweet-buns.jpg",
    "Fish Meals": "/images/fish-meals.jpg",
    "Chicken Kabab": "/images/chicken-kabab.jpg",
    Tea: "/images/tea.jpg",
    "Neer Dosa + Chicken Pulimunchi": "/images/neer-dosa-chicken-pulimunchi.jpg",
    "Pundi + Chicken Pulimunchi": "/images/pundi-chicken-pulimunchi.jpg",
};
export const CHEF_PHOTOS = {
    "Neer Dosa + Chicken Pulimunchi": "/images/neer-dosa-chicken-pulimunchi.jpg",
    "Pundi + Chicken Pulimunchi": "/images/pundi-chicken-pulimunchi.jpg",
    "Fish Meals": "/images/fish-meals.jpg",
};
export const COL = {
    Breakfast: "#e8dcc0",
    "Lunch: Mane Oota Meals": "#fbf6ea",
    "Mangalorean Specials": "#b3441d",
    "Hot Beverages": "#8a5a34",
    "Cold Beverages": "#f4f0e0",
    "Chef's Specials": "#d9763a",
    "Optional Add-ons": "#6b7a2c",
};
export const GALLERY = [{
        label: "Traditional Mangalorean Meals",
        color: "#fbf6ea",
        photo: "/images/fish-meals.jpg",
    },
    {
        label: "Neer Dosa with Chicken Pulimunchi",
        color: "#e8dcc0",
        photo: "/images/neer-dosa-chicken-pulimunchi.jpg",
    },
    {
        label: "Chicken Sukka",
        color: "#b3441d",
        photo: "/images/chicken-sukka.jpg",
    },
    {
        label: "Pundi with Chicken Pulimunchi",
        color: "#d9763a",
        photo: "/images/pundi-chicken-pulimunchi.jpg",
    },
    {
        label: "Traditional Breakfast Dishes",
        color: "#e8dcc0",
        photo: "/images/parota.jpg",
    },
    {
        label: "Harashina Yele Hittu",
        color: "#8a5a34",
        photo: "/images/harashina-yele-hittu.jpg",
    },
];