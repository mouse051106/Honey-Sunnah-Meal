const weeklyPlan = JSON.parse(localStorage.getItem('weeklyPlan')) || [];
const currentUser = localStorage.getItem('currentUser') || 'Guest';

if (document.getElementById('planList')) {
  const planList = document.getElementById('planList');
  const noMealsMsg = document.getElementById('noMealsMsg');

  function displayPlan() {
    planList.textContent = '';
    const userMeals = weeklyPlan.filter(meal => meal.author === currentUser);

    if (userMeals.length === 0) {
      noMealsMsg.style.display = 'block';
      return;
    } else {
      noMealsMsg.style.display = 'none';
    }

    userMeals.forEach((meal, index) => {
      const item = document.createElement('div');
      item.classList.add('post-box');

      const titleEl = document.createElement('h3');
      titleEl.textContent = meal.title;
      item.appendChild(titleEl);

      const notesEl = document.createElement('p');
      notesEl.innerHTML = `<strong>Meal Time:</strong> ${meal.notes || 'Not set'}`;
      item.appendChild(notesEl);
      
      if (meal.ingredients && meal.ingredients.length > 0) {
        const ingEl = document.createElement('p');
   

      if (Array.isArray(meal.ingredients)) {
        ingEl.innerHTML = `<strong>Ingredients:</strong> ${meal.ingredients.join(', ')}`;
      } else {
    
        ingEl.innerHTML = `<strong>Ingredients:</strong> ${meal.ingredients}`;
    }
        item.appendChild(ingEl);
  }
      
      const editBtn = document.createElement('button');
      editBtn.textContent = 'Edit';
      editBtn.style.marginRight = '10px';
      editBtn.addEventListener('click', () => {
        sessionStorage.setItem('editMealIndex', index);
        window.location.href = 'editmeal.html';
      });
      item.appendChild(editBtn);

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete this meal?')) {
          const globalIndex = weeklyPlan.findIndex(
            m => m.author === currentUser && m.title === meal.title
          );
          if (globalIndex > -1) {
            weeklyPlan.splice(globalIndex, 1);
            localStorage.setItem('weeklyPlan', JSON.stringify(weeklyPlan));
            displayPlan();
          }
        }
      });
      item.appendChild(deleteBtn);

      planList.appendChild(item);
    });
  }

  displayPlan();
}

if (document.getElementById('editMealForm')) {
  const editIndex = sessionStorage.getItem('editMealIndex');

  if (editIndex !== null) {
    const userMeals = weeklyPlan.filter(meal => meal.author === currentUser);
    const mealToEdit = userMeals[editIndex];

    if (mealToEdit) {
      document.getElementById('mealTitle').value = mealToEdit.title;
      document.getElementById('mealNotes').value = mealToEdit.notes;


      document.getElementById('editMealForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const updatedMeal = {
          ...mealToEdit, 
          title: document.getElementById('mealTitle').value.trim(),
          notes: document.getElementById('mealNotes').value,
          date: new Date().toLocaleString()
        };

        const globalIndex = weeklyPlan.findIndex(
          m => m.author === currentUser && m.title === mealToEdit.title
        );

        if (globalIndex > -1) {
          weeklyPlan[globalIndex] = updatedMeal;
          localStorage.setItem('weeklyPlan', JSON.stringify(weeklyPlan));

          sessionStorage.removeItem('editMealIndex');
          alert('Meal updated!');
          window.location.href = 'weeklyplan.html';
        }
      });

      document.getElementById('cancelBtn').addEventListener('click', () => {
        sessionStorage.removeItem('editMealIndex');
        window.location.href = 'weeklyplan.html';
      });
    }
  }
}
