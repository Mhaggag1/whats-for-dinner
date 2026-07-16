var meals = [
   {
      image: 'meal-1.jpg',
      title: 'Classic Beef Burger',
      description: 'Juicy homemade burger with all the fixings',
      difficulty: 'Easy',
      kitchen: 'American',
      prep: '15 mins',
      cookTime: '15min',
      serving: '4 people',
      review: '4.6 (421 reviews)',
      ingredients: [
         '500g ground beef (80/20)',
         '4 burger buns',
         '4 slices cheddar cheese',
         'Lettuce leaves',
         'Tomato slices',
         'Red onion, sliced',
         'Pickles',
         'Burger sauce or condiments',
      ],
      instructions: [
         'Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.',
         'Season patties generously with salt and pepper on both sides.',
         'Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.',
         'Add cheese slices in the last minute of cooking and cover to melt.',
         'Toast burger buns lightly on the grill or in a pan.',
         'Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.',
      ],
      nutrition: ['420 kcal', '32g', '4g'],
      tips: [
         ' Drain excess fat from beef for healthier tacos',
         ' Warm shells in oven for better texture',
         'Prepare all toppings before cooking beef',
      ],
      isExtended: false,
   },
   {
      image: 'meal-2.jpg',
      title: 'Beef Tacos',
      description:
         'Crispy tacos filled with seasoned ground beef and fresh toppings',
      difficulty: 'Easy',
      kitchen: 'Mexican',
      prep: '15 mins',
      cookTime: '20 mins',
      serving: '4 people',
      review: '4.8 (592 reviews)',
      ingredients: [
         '500g ground beef',
         '8 taco shells',
         'Shredded lettuce',
         'Diced tomatoes',
         'Cheddar cheese',
         'Taco seasoning',
         'Sour cream',
         'Salsa',
      ],
      instructions: [
         'Cook the ground beef.',
         'Add taco seasoning and simmer.',
         'Warm taco shells.',
         'Fill shells with beef.',
         'Add vegetables and cheese.',
         'Serve with salsa and sour cream.',
      ],
      nutrition: ['430 kcal', '24g', '5g'],
      tips: [
         'Warm taco shells before serving.',
         'Drain excess fat.',
         'Use fresh salsa.',
      ],
      isExtended: false,
   },
   {
      image: 'meal-3.jpg',
      title: 'Chicken Biryani',
      description: 'Fragrant rice cooked with chicken and Indian spices',
      difficulty: 'Hard',
      kitchen: 'Indian',
      prep: '25 mins',
      cookTime: '45 mins',
      serving: '6 people',
      review: '5.0 (981 reviews)',
      ingredients: [
         'Chicken',
         'Basmati rice',
         'Yogurt',
         'Onions',
         'Biryani spices',
         'Saffron',
         'Butter',
         'Fresh coriander',
      ],
      instructions: [
         'Marinate chicken.',
         'Cook onions.',
         'Cook chicken.',
         'Layer rice and chicken.',
         'Steam until done.',
         'Serve hot.',
      ],
      nutrition: ['690 kcal', ' 41g', '58g'],
      tips: [
         'Use aged basmati rice.',
         'Do not overcook rice.',
         'Rest before serving.',
      ],
      isExtended: true,
   },
   {
      image: 'meal-4.jpg',
      title: 'Greek Salad',
      description: 'Fresh Mediterranean salad with feta cheese',
      difficulty: 'Easy',
      kitchen: 'Greek',
      prep: '15 mins',
      cookTime: '0 mins',
      serving: '2 people',
      review: '4.5 (240 reviews)',
      ingredients: [
         'Tomatoes',
         'Cucumber',
         'Red onion',
         'Feta cheese',
         'Olives',
         'Olive oil',
         'Oregano',
         'Lemon juice',
      ],
      instructions: [
         'Chop vegetables.',
         'Mix together.',
         'Add feta.',
         'Drizzle dressing.',
         'Season.',
         'Serve chilled.',
      ],
      nutrition: ['210 kcal', '4g', '14g'],
      tips: ['Use fresh vegetables.', 'Add feta last.', 'Serve cold.'],
      isExtended: false,
   },
   {
      image: 'meal-5.jpg',
      title: 'Spaghetti Bolognese',
      description: 'Classic Italian pasta with rich meat sauce',
      difficulty: 'Medium',
      kitchen: 'Italian',
      prep: '20 mins',
      cookTime: '40 mins',
      serving: '4 people',
      review: '4.9 (640 reviews)',
      ingredients: [
         'Ground beef',
         'Spaghetti',
         'Tomatoes',
         'Onion',
         'Garlic',
         'Olive oil',
         'Parmesan',
         'Basil',
      ],
      instructions: [
         'Cook beef.',
         'Prepare sauce.',
         'Boil spaghetti.',
         'Mix pasta with sauce.',
         'Top with parmesan.',
         'Serve hot.',
      ],
      nutrition: [' 560 kcal', '30g', '49g'],
      tips: [
         'Simmer sauce longer.',
         'Use fresh basil.',
         'Serve with garlic bread.',
      ],
      isExtended: true,
   },
   {
      image: 'meal-6.jpg',
      title: 'Fish and Chips',
      description: 'Crispy battered fish served with fries',
      difficulty: 'Medium',
      kitchen: 'British',
      prep: '20 mins',
      cookTime: '25 mins',
      serving: '4 people',
      review: '4.7 (458 reviews)',
      ingredients: [
         'White fish fillets',
         'Potatoes',
         'Flour',
         'Baking powder',
         'Cold sparkling water',
         'Salt',
         'Pepper',
         'Oil',
      ],
      instructions: [
         'Prepare batter.',
         'Cut potatoes.',
         'Fry potatoes.',
         'Coat fish.',
         'Fry until golden.',
         'Serve together.',
      ],
      nutrition: ['610 kcal', '33g', '48g'],
      tips: [
         'Use cold batter.',
         'Dry fish before coating.',
         'Serve immediately.',
      ],
      isExtended: true,
   },

   {
      image: 'meal-7.jpg',
      title: 'Vegetable Soup',
      description: 'Healthy homemade vegetable soup packed with flavor',
      difficulty: 'Easy',
      kitchen: 'International',
      prep: '15 mins',
      cookTime: '30 mins',
      serving: '5 people',
      review: '4.6 (284 reviews)',
      ingredients: [
         'Carrots',
         'Celery',
         'Potatoes',
         'Tomatoes',
         'Vegetable broth',
         'Onion',
         'Garlic',
         'Parsley',
      ],
      instructions: [
         'Chop vegetables.',
         'Cook onions.',
         'Add vegetables.',
         'Pour broth.',
         'Simmer until tender.',
         'Serve warm.',
      ],
      nutrition: ['180 kcal', ' 6g', ' 24g'],
      tips: [
         'Add herbs at the end.',
         'Use homemade broth.',
         'Store leftovers in the fridge.',
      ],
      isExtended: true,
   },
];

// Get elemnts
var mealName = document.getElementById('mealName');
var mealImg = document.getElementById('mealImg');
var prepTime = document.getElementById('prepTime');
var cookTime = document.getElementById('cookTime');
var servings = document.getElementById('servings');
var difficulty = document.getElementById('difficulty');
var kitchen = document.getElementById('kitchen');
var description = document.getElementById('description');
var ingredients = document.getElementById('buying-tab-pane');
var instructions = document.getElementById('selling-tab-pane');
var nutritionCal = document.getElementById('cal');
var carb = document.getElementById('carb');
var fiber = document.getElementById('fiber');
var tips = document.getElementById('investing-tab-pane');
var warning = document.getElementById('warning');

var random, oldIndex;

function display() {
   changeIndex();
   changeImage();
   changeName();
   changePrepTime();
   changeCookTime();
   changeServings();
   changeDifficulty();
   changeKitchen();
   changeDescription();
   changeIngredients();
   changeInstrauctions();
   changeNutritionCal();
   changeCarb();
   changeFiber();
   changeTips();
   toggleWarning();
}

function changeIndex() {
   do {
      random = Math.floor(Math.random() * meals.length);
   } while (random == oldIndex);
   oldIndex = random;
}

function changeName() {
   mealName.innerHTML = meals[oldIndex].title;
}

function changeImage() {
   mealImg.setAttribute('src', `./images/${meals[oldIndex].image}`);
}

function changePrepTime() {
   prepTime.innerHTML = meals[oldIndex].prep;
}

function changeCookTime() {
   cookTime.innerHTML = meals[oldIndex].cookTime;
}

function changeServings() {
   servings.innerHTML = meals[oldIndex].serving;
}

function changeDifficulty() {
   difficulty.innerHTML = meals[oldIndex].difficulty;
}

function changeKitchen() {
   kitchen.innerHTML = meals[oldIndex].kitchen;
}

function changeDescription() {
   description.innerHTML = meals[oldIndex].description;
}

function changeIngredients() {
   var box = '';
   for (var i = 0; i < meals[oldIndex].ingredients.length; i++) {
      box += `<div class="d-flex mt-4 gap-3 align-items-center">
                              <span
                                 class="px-2 fw-bold fs-4 text-white orange-bg rounded-circle d-flex align-items-center"
                              >
                                 ${i + 1}
                              </span>
                              <span class="fs-5 text-muted">
                                 ${meals[oldIndex].ingredients[i]}
                              </span>
                           </div>`;
   }

   ingredients.innerHTML = box;
}

function changeInstrauctions() {
   var box = '';
   for (var i = 0; i < meals[oldIndex].instructions.length; i++) {
      box += `<div class="d-flex mt-4 gap-3">
                              <span
                                 class="px-3 fw-bolder fs-4 text-white orange-bg rounded-3 d-flex align-items-center"
                              >
                                 ${i + 1}
                              </span>
                              <span class="text-muted fs-5">
                                 ${meals[oldIndex].instructions[i]}
                              </span>
                           </div>`;
   }
   instructions.innerHTML = box;
}

function changeNutritionCal() {
   nutritionCal.innerHTML = `<div
                                       class="d-flex justify-content-between bg-white p-3 rounded-3"
                                       id="cal"
                                    >
                                       <div
                                          class="d-flex gap-3 align-items-center"
                                       >
                                          <i
                                             class="fa-solid fa-fire text-warning fs-4"
                                          ></i>
                                          <span class="fs-4 fw-bold text-muted">
                                             Calories
                                          </span>
                                       </div>
                                       <span class="fs-3 fw-bolder">
                                           ${meals[oldIndex].nutrition[0]}
                                       </span>
                                    </div>`;
}

function changeCarb() {
   carb.innerHTML = `<div
                                       class="d-flex justify-content-between bg-white p-3 rounded-3"
                                       id="carb"
                                    >
                                       <div
                                          class="d-flex gap-3 align-items-center"
                                       >
                                          <i
                                             class="fa-solid fa-wheat-awn text-danger fs-4"
                                          ></i>
                                          <span class="fs-4 fw-bold text-muted">
                                             Carbohydrates
                                          </span>
                                       </div>
                                       <span class="fs-3 fw-bolder"> ${meals[oldIndex].nutrition[1]}</span>
                                    </div>`;
}

function changeFiber() {
   fiber.innerHTML = `<div
                                       class="d-flex justify-content-between bg-white p-3 rounded-3"
                                       id="fiber"
                                    >
                                       <div
                                          class="d-flex gap-3 align-items-center"
                                       >
                                          <i
                                             class="fa-solid fa-seedling text-success fs-4"
                                          ></i>
                                          <span class="fs-4 fw-bold text-muted">
                                             Fiber
                                          </span>
                                       </div>
                                       <span class="fs-3 fw-bolder"> ${meals[oldIndex].nutrition[2]}</span>
                                    </div>`;
}

function changeTips() {
   var box = '';
   for (var i = 0; i < meals[oldIndex].tips.length; i++) {
      box += `<div class="bg-white mt-2 mb-3 p-3 fs-4 chef">
                              <span>
                                 <i
                                    class="fa-solid fa-circle-check text-danger"
                                 ></i>
                              </span>
                              ${meals[oldIndex].tips[i]}
                           </div>`;
   }
   tips.innerHTML = box;
}

function toggleWarning() {
   warning.innerHTML = meals[oldIndex].isExtended
      ? `
                           <div
                              class="bg-danger-subtle rounded-4 p-2 d-flex justify-content-center align-items-center gap-3 warning-left-border"
                           >
                              <i
                                 class="fa-solid fa-warning fs-3 text-danger"
                              ></i>
                              <div>
                                 <p class="text-danger fw-bold mb-0 mt-2 fs-4">
                                    Extended Preparation Time
                                 </p>
                                 <p class="text-danger fw-light">
                                    This recipe requires more than 45 minutes to
                                    prepare. Plan accordingly!
                                 </p>
                              </div>
                           </div>`
      : '';
}
