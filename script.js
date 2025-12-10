const recipes = [
  {
    title: "Veg Fried Rice",
    category: "veg",
    image: "veg.jpg",
    ingredients: [
      "1 cup cooked rice",
      "1/2 cup chopped carrots",
      "1/2 cup peas",
      "2 tbsp soy sauce",
      "1 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil in a pan.",
      "Add chopped vegetables and sauté for 3-4 minutes.",
      "Add cooked rice and soy sauce, mix well.",
      "Cook for 2 more minutes, season with salt.",
      "Serve hot."
    ],
    video: "https://www.youtube.com/watch?v=ZTgVFe4_H-s"
  },
  {
    title: "Chicken Biriyani",
    category: "non-veg",
    image: "nonveg.jpeg",
    ingredients: [
      "2 cups basmati rice",
      "500g chicken pieces",
      "1 cup yogurt",
      "2 onions, sliced",
      "2 tbsp biriyani masala",
      "Salt & spices to taste"
    ],
    instructions: [
      "Marinate chicken with yogurt and spices for 1 hour.",
      "Fry onions until golden.",
      "Cook rice separately until 70% done.",
      "Layer chicken and rice in a pot, cook on low heat 20 mins.",
      "Garnish and serve hot."
    ],
    video: "https://www.youtube.com/shorts/hlf8LDdf720"
  },
  {
    title: "Mango Juice",
    category: "drinks",
    image: "mango.jpg",
    ingredients: [
      "2 ripe mangoes",
      "1 cup chilled water",
      "2 tsp sugar",
      "Ice cubes"
    ],
    instructions: [
      "Peel and chop mangoes.",
      "Blend mangoes with water and sugar.",
      "Pour into glass with ice cubes.",
      "Serve chilled."
    ],
    video: "https://www.youtube.com/watch?v=gGm_H1SPdYs"
  },
  {
    title: "Pasta Alfredo",
    category: "veg",
    image: "pasta.jpg",
    ingredients: [
      "200g pasta",
      "1 cup cream",
      "1/2 cup parmesan cheese",
      "2 cloves garlic",
      "Salt & pepper to taste"
    ],
    instructions: [
      "Cook pasta as per package instructions.",
      "In a pan, heat cream and add garlic.",
      "Add cooked pasta, mix well.",
      "Sprinkle parmesan, season with salt and pepper.",
      "Serve immediately."
    ],
    video: "https://www.youtube.com/watch?v=YEWMXR7-ImY"
  }
];

// LOAD RECIPES FUNCTION
function loadRecipes(list) {
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";

  list.forEach((rec, index) => {
    container.innerHTML += `
      <div class="card">
        <img src="${rec.image}">
        <h3>${rec.title}</h3>
        <span class="fav" onclick="toggleFav(this)">❤️</span>
        <button onclick="openModal(${index})" class="tab" style="margin-top:10px">View Recipe</button>
      </div>
    `;
  });
}

loadRecipes(recipes);

// FAVORITE BUTTON
function toggleFav(el) {
  el.classList.toggle("active");
}

// SEARCH
document.getElementById("searchInput").addEventListener("keyup", function(){
  const search = this.value.toLowerCase();
  const filtered = recipes.filter(r => r.title.toLowerCase().includes(search));
  loadRecipes(filtered);
});

// FILTER BY CATEGORY
function filterCategory(cat) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  event.target.classList.add("active");

  if (cat === "all") loadRecipes(recipes);
  else loadRecipes(recipes.filter(r => r.category === cat));
}

// OPEN MODAL
function openModal(i){
  const recipe = recipes[i];
  document.getElementById("modalTitle").innerText = recipe.title;
  document.getElementById("modalImg").src = recipe.image;

  // Ingredients
  let ingList = "<ul>";
  recipe.ingredients.forEach(ing => {
    ingList += `<li>${ing}</li>`;
  });
  ingList += "</ul>";

  // Instructions
  let instrList = "<ol>";
  recipe.instructions.forEach(ins => {
    instrList += `<li>${ins}</li>`;
  });
  instrList += "</ol>";

  document.getElementById("modalDesc").innerHTML = `<h3>Ingredients:</h3>${ingList}<h3>Instructions:</h3>${instrList}<a href="${recipe.video}" target="_blank" class="yt-btn">Watch Video</a>`;

  document.getElementById("modal").style.display = "flex";
}

// CLOSE MODAL
function closeModal(){
  document.getElementById("modal").style.display = "none";
}
// OPEN MODAL
function openModal(i){
  const recipe = recipes[i];
  document.getElementById("modalTitle").innerText = recipe.title;
  document.getElementById("modalImg").src = recipe.image;

  // Ingredients
  let ingList = "<ul>";
  recipe.ingredients.forEach(ing => {
    ingList += `<li>${ing}</li>`;
  });
  ingList += "</ul>";

  // Instructions
  let instrList = "<ol>";
  recipe.instructions.forEach(ins => {
    instrList += `<li>${ins}</li>`;
  });
  instrList += "</ol>";

  document.getElementById("modalDesc").innerHTML = `<h3>Ingredients:</h3>${ingList}<h3>Instructions:</h3>${instrList}<a href="${recipe.video}" target="_blank" class="yt-btn">Watch Video</a>`;

  const modal = document.getElementById("modal");
  modal.style.display = "flex";

  // Close modal on clicking outside content
  modal.addEventListener("click", function(e) {
    if(e.target === modal) { 
      closeModal();
    }
  });
}

// CLOSE MODAL
function closeModal(){
  document.getElementById("modal").style.display = "none";
}
