const recipeList = document.getElementById("recipe-list");
const fetchBtn = document.getElementById("fetchRecipes");

fetchBtn.addEventListener("click", async () => {
  const ingredient = document.getElementById("ingredient").value.trim();
  if (!ingredient) return alert("Please enter an ingredient!");

  recipeList.innerHTML = "<p>Loading recipes...</p>";

  try {
    const res = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?apiKey=ce8ca0a377fa45c09d4987e9db1e5529&ingredients=${ingredient}`
    );
    if (!res.ok) throw new Error("Failed to fetch recipes");

    const data = await res.json();

    if (!data.length) {
      recipeList.innerHTML = "<p>No recipes found for this ingredient.</p>";
      return;
    }

    recipeList.innerHTML = "";


    data.forEach(recipe => {
      const haveIngredients = recipe.usedIngredients.map(i => i.name);
      const needIngredients = recipe.missedIngredients.map(i => i.name);

      const card = document.createElement("div");
      card.classList.add("recipe-card");

      card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" class="recipe-img">
        <h4 class="recipe-title">${recipe.title}</h4>

        ${
          haveIngredients.length
            ? `<p class="have-ingredients"><strong>Used Ingredients: </strong> ${haveIngredients.join(", ")}</p>`
            : ""
        }

        ${
          needIngredients.length
            ? `<p class="need-ingredients"><strong>Missed Ingredients: </strong> ${needIngredients.join(", ")}</p>`
            : ""
        }

        <button class="weeklyBtn">Add to Weekly Plan</button>
        <button class="reviewBtn">Add to Review Posting</button>
      `;

      card.querySelector(".weeklyBtn").addEventListener("click", () => {
        addToWeeklyPlan(recipe.title, [...haveIngredients, ...needIngredients]);
      });

      card.querySelector(".reviewBtn").addEventListener("click", () => {
        addToReview(recipe.title);
      });

      recipeList.appendChild(card);
    });
  } catch (err) {
    recipeList.innerHTML = `<p>Error fetching recipes: ${err.message}</p>`;
    console.error(err);
  }
});


function addToWeeklyPlan(title, ingredients) {
  const currentUser = localStorage.getItem("currentUser") || "Guest";
  const weeklyPlan = JSON.parse(localStorage.getItem("weeklyPlan")) || [];

  weeklyPlan.push({
    title,
    ingredients,
    notes: "",
    author: currentUser,
    date: new Date().toLocaleString(),
  });

  localStorage.setItem("weeklyPlan", JSON.stringify(weeklyPlan));
  alert(`"${title}" added to your Weekly Plan!`);
  updateWeeklyPlanCount();
}

function addToReview(title) {
  const currentUser = localStorage.getItem("currentUser") || "Guest";
  const draftPost = {
    title,
    review: "A Sunnah meal ...",
    author: currentUser,
    date: new Date().toLocaleString(),
  };
  localStorage.setItem("draftPost", JSON.stringify(draftPost));
  window.location.href = "post.html";
}

document.getElementById("PostBtn")?.addEventListener("click", e => {
  e.preventDefault();
  window.location.href = "postings.html";
});

document.getElementById("PostBtnWeek")?.addEventListener("click", e => {
  e.preventDefault();
  window.location.href = "weeklyplan.html";
});


window.addEventListener("load", () => {
  updatePostsCount?.();
  updateWeeklyPlanCount?.();
});
