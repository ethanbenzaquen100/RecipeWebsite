document.addEventListener("DOMContentLoaded", () => {

const url = 'https://www.themealdb.com/api/json/v1/1/random.php';
const mainCats = 'https://www.themealdb.com/api/json/v1/1/categories.php';
const searchCat = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=';
const searchById = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i=';

var title = document.getElementById("title");
var recipeDiv = document.getElementById("recipe");
var randomBtn = document.getElementById("getRandom");
var instructions = document.getElementById("instructions");
var ingredientsList = document.getElementById("ingredients");
var ingredientTitle = document.getElementById("ingredientTitle");
var img = document.getElementById("mealImg");

var catUl = document.getElementById("catUl");

var left = document.getElementById("left");
var right = document.getElementById("right");
var currentMealIndex = 0; 
var currentMealArray = [];

async function getRandomMeal() {

  recipeDiv.style.visibility = "visible";
  ingredientTitle.style.visibility = "visible";
  img.style.visibility = "visible";
  randomBtn.style.visibility = "visible";
  left.style.visibility = "visible";
  right.style.visibility = "visible";

  ingredientsList.innerHTML = "";

	try {
		const response = await fetch(url);
		const result = await response.json();

        let meal = result.meals[0];

        title.innerHTML = meal.strMeal;
        instructions.innerHTML = meal.strInstructions;
        img.src = meal.strMealThumb;

        for (let i = 1; i <= 100; i++) {
          const ingredient = meal[`strIngredient1`.replace("1", i)];
          const measure = meal[`strMeasure1`.replace("1", i)];
        
          if(ingredient){
            const li = document.createElement("li");
            li.textContent = `${measure} ${ingredient}`;
            ingredientsList.appendChild(li);
          }
        }        
	} catch (error) {
		console.error(error);
	}
}

async function getCatSetUp(){
  
  try{
    const response = await fetch(mainCats);
    const result = await response.json();

    for(let i = 0; i < result.categories.length; i++){

        let li = document.createElement("li");
        let button = document.createElement("button");
        let cat = result.categories[i].strCategory;

        button.textContent = cat;
        button.className = "catButton";
        button.addEventListener("click", () => getFoodFromCat(cat));

        li.appendChild(button);
        li.className = "catLi";

        catUl.appendChild(li);
    }
  } catch (error) {
    console.error(error);
  }
}

async function getFoodFromCat(cat){
  try {
    const response = await fetch(searchCat + encodeURIComponent(cat));
    const result = await response.json();

    currentMealArray = result.meals;
    currentMealIndex = 0;

    setFood();

  } catch (error) {
    console.error(error);
  }
}

async function setFood(){

  try{

    recipeDiv.style.visibility = "visible";
    ingredientTitle.style.visibility = "visible";
    img.style.visibility = "visible";
    randomBtn.style.visibility = "visible";
    left.style.visibility = "visible";
    right.style.visibility = "visible";

    let id = currentMealArray[currentMealIndex].idMeal;
    const response = await fetch(searchById + encodeURIComponent(id));
    const result = await response.json();

    console.log(result.meals);
    let meal = result.meals[0];

    ingredientsList.innerHTML = "";
      
    title.innerHTML = meal.strMeal;
    instructions.innerHTML = meal.strInstructions;
    img.src = meal.strMealThumb;

    for (let i = 1; i <= 100; i++) {
      const ingredient = meal[`strIngredient1`.replace("1", i)];
      const measure = meal[`strMeasure1`.replace("1", i)];
    
      if(ingredient){
        const li = document.createElement("li");
        li.textContent = `${measure} ${ingredient}`;
        ingredientsList.appendChild(li);
      }
    }    
  } catch(error) {
    console.log(error);
  }
}

function clickLeft(){
  if(currentMealIndex > 0){
    currentMealIndex -= 1;
    setFood();
  }
}

function clickRight(){
  if(currentMealIndex < currentMealArray.length - 1){
    currentMealIndex += 1;
    setFood();
  }
}

left.addEventListener("click", clickLeft);
right.addEventListener("click", clickRight);

document.addEventListener('keydown', function(event) {

  if (event.key === 'ArrowRight') {
    if(currentMealIndex < currentMealArray.length - 1){
      currentMealIndex += 1;
      setFood();
    }
  }
  if (event.key === 'ArrowLeft'){
    if(currentMealIndex > 0){
      currentMealIndex -= 1;
      setFood();
    }
  }
});

randomBtn.addEventListener("click", getRandomMeal);

getCatSetUp();

});