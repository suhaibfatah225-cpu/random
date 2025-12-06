const recipes = [{
        image: "./Images/image1.avif",
        title: "Thai Green Curry",
        description: "Vibrant curry with coconut milk & vegetables",
        rating: "4.7 (312 reviews)",
        prep: "15 min",
        cook: "25 min",
        serve: "4 people",
        difficulty: "Intermediate",
        category: "Asian",
        recipe: ["2 tbsp green curry paste", "400ml coconut milk", "300g chicken", "1 red bell pepper", "100g green beans", "1 eggplant", "2 tbsp fish sauce", "1 tbsp palm sugar"],
        instructions: ["Heat a large pot", "Add coconut milk and curry paste", "Cook chicken until no longer pink", "Add vegetables, fish sauce, sugar", "Simmer 15-20 min", "Serve with rice"],
        nutrition: [{ label: "Calories", value: "420 kcal" }, { label: "Protein", value: "26g" }, { label: "Carbs", value: "22g" }, { label: "Fat", value: "26g" }, { label: "Fiber", value: "5g" }, { label: "Sodium", value: "890mg" }],
        tips: ["Adjust spice level", "Add vegetables in stages", "Fresh Thai basil is essential", "Use full-fat coconut milk"]
    },
    {
        image: "./Images/image2.avif",
        title: "Beef Teriyaki",
        description: "Sweet and savory Japanese-style glazed beef",
        rating: "4.9 (488 reviews)",
        prep: "10 min",
        cook: "20 min",
        serve: "3 people",
        difficulty: "Easy",
        category: "Japanese",
        recipe: ["300g beef strips", "3 tbsp soy sauce", "2 tbsp brown sugar", "1 tbsp rice vinegar", "1 tsp ginger", "1 garlic clove", "1 tbsp sesame oil"],
        instructions: ["Mix soy sauce, sugar, vinegar, ginger and garlic", "Heat oil and cook beef until browned", "Pour sauce over beef", "Simmer 10 mins", "Serve with rice"],
        nutrition: [{ label: "Calories", value: "510 kcal" }, { label: "Protein", value: "32g" }, { label: "Carbs", value: "28g" }, { label: "Fat", value: "30g" }, { label: "Fiber", value: "2g" }, { label: "Sodium", value: "780mg" }],
        tips: ["Use flank steak", "Add honey", "Cook on high heat", "Top with green onions & sesame seeds"]
    },
    {
        image: "./Images/image3.avif",
        title: "Spaghetti Carbonara",
        description: "Creamy Italian pasta with pancetta and parmesan",
        rating: "4.8 (365 reviews)",
        prep: "10 min",
        cook: "15 min",
        serve: "2 people",
        difficulty: "Easy",
        category: "Italian",
        recipe: ["200g spaghetti", "100g pancetta", "2 eggs", "50g parmesan", "1 garlic clove", "Salt & pepper"],
        instructions: ["Cook spaghetti", "Fry pancetta with garlic", "Whisk eggs and cheese", "Combine spaghetti with pancetta and egg mixture", "Serve immediately"],
        nutrition: [{ label: "Calories", value: "600 kcal" }, { label: "Protein", value: "25g" }, { label: "Carbs", value: "75g" }, { label: "Fat", value: "20g" }, { label: "Fiber", value: "3g" }, { label: "Sodium", value: "900mg" }],
        tips: ["Use fresh eggs", "Reserve pasta water", "Serve immediately", "Top with extra parmesan"]
    },
    {
        image: "./Images/image4.avif",
        title: "Chicken Tikka Masala",
        description: "Spiced grilled chicken in creamy tomato sauce",
        rating: "4.7 (400 reviews)",
        prep: "20 min",
        cook: "40 min",
        serve: "4 people",
        difficulty: "Medium",
        category: "Indian",
        recipe: ["500g chicken", "2 tbsp tikka masala paste", "200ml cream", "1 onion", "2 garlic cloves", "1 tsp ginger", "Salt & pepper"],
        instructions: ["Marinate chicken", "Grill chicken", "Fry onions, garlic, ginger", "Add tikka paste and cream", "Simmer with chicken", "Serve with naan"],
        nutrition: [{ label: "Calories", value: "450 kcal" }, { label: "Protein", value: "35g" }, { label: "Carbs", value: "10g" }, { label: "Fat", value: "30g" }, { label: "Fiber", value: "3g" }, { label: "Sodium", value: "700mg" }],
        tips: ["Marinate overnight", "Use fresh cream", "Serve with coriander", "Adjust spice as needed"]
    },
    {
        image: "./Images/image5.avif",
        title: "Veggie Stir Fry",
        description: "Quick and healthy stir-fried vegetables",
        rating: "4.6 (290 reviews)",
        prep: "10 min",
        cook: "10 min",
        serve: "2 people",
        difficulty: "Easy",
        category: "Asian",
        recipe: ["1 broccoli", "1 carrot", "1 bell pepper", "2 tbsp soy sauce", "1 tsp sesame oil", "1 garlic clove"],
        instructions: ["Chop vegetables", "Heat oil in wok", "Add garlic", "Add vegetables", "Add soy sauce", "Stir fry 5-7 min", "Serve hot"],
        nutrition: [{ label: "Calories", value: "200 kcal" }, { label: "Protein", value: "5g" }, { label: "Carbs", value: "25g" }, { label: "Fat", value: "8g" }, { label: "Fiber", value: "6g" }, { label: "Sodium", value: "500mg" }],
        tips: ["Cook on high heat", "Do not overcook", "Use sesame oil", "Add chili for spice"]
    },
    {
        image: "./Images/image6.avif",
        title: "Grilled Salmon",
        description: "Salmon fillets grilled with lemon and herbs",
        rating: "4.8 (310 reviews)",
        prep: "15 min",
        cook: "20 min",
        serve: "2 people",
        difficulty: "Easy",
        category: "Seafood",
        recipe: ["2 salmon fillets", "1 lemon", "2 tsp olive oil", "1 tsp dill", "Salt & pepper"],
        instructions: ["Preheat grill", "Brush salmon with oil and season", "Grill 8-10 min", "Squeeze lemon", "Serve"],
        nutrition: [{ label: "Calories", value: "350 kcal" }, { label: "Protein", value: "30g" }, { label: "Carbs", value: "0g" }, { label: "Fat", value: "25g" }, { label: "Fiber", value: "0g" }, { label: "Sodium", value: "600mg" }],
        tips: ["Do not overcook", "Use fresh dill", "Serve with lemon wedges"]
    },
    {
        image: "./Images/image7.avif",
        title: "Pancakes",
        description: "Fluffy breakfast pancakes with syrup",
        rating: "4.5 (500 reviews)",
        prep: "10 min",
        cook: "15 min",
        serve: "3 people",
        difficulty: "Easy",
        category: "Breakfast",
        recipe: ["1 cup flour", "1 cup milk", "1 egg", "2 tbsp sugar", "1 tsp baking powder", "Pinch of salt"],
        instructions: ["Mix dry ingredients", "Add milk and egg", "Whisk batter", "Cook on griddle 2-3 min each side", "Serve with syrup"],
        nutrition: [{ label: "Calories", value: "300 kcal" }, { label: "Protein", value: "8g" }, { label: "Carbs", value: "45g" }, { label: "Fat", value: "8g" }, { label: "Fiber", value: "2g" }, { label: "Sodium", value: "300mg" }],
        tips: ["Do not overmix", "Use non-stick pan", "Serve hot", "Add fruits"]
    },
    {
        image: "./Images/image8.avif",
        title: "Caesar Salad",
        description: "Classic salad with romaine and creamy dressing",
        rating: "4.6 (270 reviews)",
        prep: "15 min",
        cook: "0 min",
        serve: "2 people",
        difficulty: "Easy",
        category: "Salad",
        recipe: ["1 romaine lettuce", "50g parmesan", "50g croutons", "2 tbsp Caesar dressing"],
        instructions: ["Wash lettuce", "Toss with dressing", "Top with parmesan and croutons", "Serve chilled"],
        nutrition: [{ label: "Calories", value: "220 kcal" }, { label: "Protein", value: "8g" }, { label: "Carbs", value: "10g" }, { label: "Fat", value: "18g" }, { label: "Fiber", value: "3g" }, { label: "Sodium", value: "400mg" }],
        tips: ["Use fresh lettuce", "Add more dressing if desired", "Serve immediately"]
    },
    {
        image: "./Images/image9.avif",
        title: "Chocolate Cake",
        description: "Rich and moist chocolate cake",
        rating: "4.9 (450 reviews)",
        prep: "20 min",
        cook: "30 min",
        serve: "8 people",
        difficulty: "Medium",
        category: "Dessert",
        recipe: ["200g flour", "200g sugar", "100g cocoa", "3 eggs", "150g butter", "1 tsp baking powder"],
        instructions: ["Preheat oven", "Mix dry ingredients", "Add eggs and butter", "Bake 30 min", "Cool and serve"],
        nutrition: [{ label: "Calories", value: "450 kcal" }, { label: "Protein", value: "6g" }, { label: "Carbs", value: "60g" }, { label: "Fat", value: "20g" }, { label: "Fiber", value: "5g" }, { label: "Sodium", value: "350mg" }],
        tips: ["Use good cocoa", "Do not overbake", "Cool before frosting"]
    },
    {
        image: "./Images/image10.avif",
        title: "Shrimp Fried Rice",
        description: "Quick fried rice with shrimp and veggies",
        rating: "4.7 (320 reviews)",
        prep: "10 min",
        cook: "15 min",
        serve: "2 people",
        difficulty: "Easy",
        category: "Asian",
        recipe: ["150g shrimp", "1 cup rice", "1 carrot", "1 egg", "2 tbsp soy sauce", "1 garlic clove"],
        instructions: ["Cook rice", "Sauté garlic and shrimp", "Add vegetables", "Add rice and soy sauce", "Add egg", "Stir well"],
        nutrition: [{ label: "Calories", value: "400 kcal" }, { label: "Protein", value: "20g" }, { label: "Carbs", value: "50g" }, { label: "Fat", value: "10g" }, { label: "Fiber", value: "3g" }, { label: "Sodium", value: "600mg" }],
        tips: ["Use cold rice", "Do not overcook shrimp", "Season to taste"]
    },
    {
        image: "./Images/image11.avif",
        title: "Margherita Pizza",
        description: "Classic pizza with tomato, mozzarella, and basil",
        rating: "4.8 (390 reviews)",
        prep: "15 min",
        cook: "20 min",
        serve: "2 people",
        difficulty: "Medium",
        category: "Italian",
        recipe: ["Pizza dough", "100g mozzarella", "50g tomato sauce", "Fresh basil", "Olive oil"],
        instructions: ["Preheat oven", "Spread sauce on dough", "Add mozzarella and basil", "Bake 20 min", "Drizzle with olive oil"],
        nutrition: [{ label: "Calories", value: "550 kcal" }, { label: "Protein", value: "20g" }, { label: "Carbs", value: "60g" }, { label: "Fat", value: "25g" }, { label: "Fiber", value: "3g" }, { label: "Sodium", value: "800mg" }],
        tips: ["Use fresh mozzarella", "Preheat oven", "Do not overload toppings", "Bake on pizza stone if possible"]
    }
];

let currentRecipeIndex = 0;

function nextRecipe() {
    currentRecipeIndex = (currentRecipeIndex + 1) % recipes.length;
    const r = recipes[currentRecipeIndex];

    document.getElementById("recipeImage").src = r.image;
    document.getElementById("recipeTitle").textContent = r.title;
    document.getElementById("recipeDesc").textContent = r.description;
    document.getElementById("ratingText").textContent = r.rating;
    document.getElementById("prepTime").textContent = r.prep;
    document.getElementById("cookTime").textContent = r.cook;
    document.getElementById("servings").textContent = r.serve;
    document.getElementById("difficulty").textContent = r.difficulty;
    document.getElementById("category").textContent = r.category;

    // Recipe list
    let recipeHTML = "";
    r.recipe.forEach((item, i) => recipeHTML += `<li class="my-3"><span>${i+1}</span> ${item}</li>`);
    document.getElementById("recipeList").innerHTML = recipeHTML;

    // Instructions
    let instructionHTML = "";
    r.instructions.forEach((item, i) => instructionHTML += `<li class="my-3"><span>${i+1}</span> ${item}</li>`);
    document.getElementById("instructionList").innerHTML = instructionHTML;

    // Nutrition with icons
    let nutritionHTML = `<div class="row g-3">`;
    const icons = [
        '<i class="fa-solid fa-fire nutri-icon text-danger"></i>', // Calories
        '<i class="fa-solid fa-dumbbell nutri-icon text-primary"></i>', // Protein
        '<i class="fa-solid fa-wheat-awn nutri-icon text-warning"></i>', // Carbs
        '<i class="fa-solid fa-droplet nutri-icon text-danger-emphasis"></i>', // Fat
        '<i class="fa-solid fa-leaf nutri-icon text-success"></i>', // Fiber
        '<i class="fa-solid fa-cube nutri-icon"></i>' // Sodium
    ];
    r.nutrition.forEach((n, index) => {
        nutritionHTML += `
        <div class="col-12 col-sm-6 col-lg-4">
          <div class="nutri-box d-flex justify-content-between align-items-center p-2">
            ${icons[index] || ''}
            <div>
              <div class="nutri-label fw-bold">${n.label}</div>
              <div class="nutri-value">${n.value}</div>
            </div>
          </div>
        </div>`;
    });
    nutritionHTML += `</div>`;
    document.getElementById("nutritionBoxes").innerHTML = nutritionHTML;

    // Tips
    let tipsHTML = "";
    r.tips.forEach(t => {
        tipsHTML += `
        <div class="border-contct mb-3 p-3 rounded-2 d-flex justify-content-start gap-3 align-items-center">
            <i class="fa-solid fa-check"></i>
            <span>${t}</span>
        </div>`;
    });
    document.getElementById("tipsList").innerHTML = tipsHTML;
}

// Initialize first recipe
nextRecipe();