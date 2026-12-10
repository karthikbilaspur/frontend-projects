# FitZone — Smart Fitness Coach

Train + Eat Smart in one app. Combines a Gym Website (FitZone) + Meal Generator (TheMealDB) into a Smart Plan builder.

 Features
- Smart Plan Builder: Pick goal (Lose Weight / Gain Muscle / Stay Fit) + diet + workout → get workout + Breakfast / Lunch / Dinner
- Meal Generator: Search by name, filter by Category / Area / Ingredient, Random Meal, full recipe + ingredients + YouTube video
- Classes: Yoga, Pilates, CrossFit — “Use in my plan” jumps to plan builder
- Trainers, Membership, Contact: With validation, saved plan (localStorage), print plan
- Responsive: Works on mobile + desktop

 Files
- `index.html` — structure
- `styles.css` — all styling
- `script.js` — all logic + API calls

 How to Run
1. Unzip the folder
2. Open `index.html` in any browser (double-click)
3. Internet required for meal API + images
No build step, no server needed. For best results use Live Server in VS Code.

 API
TheMealDB — https://www.themealdb.com/api/json/v1/1/
- `random.php`, `search.php?s=`, `filter.php?c= / ?a= / ?i=`, `lookup.php?i=`

 How the Plan Works
- Lose Weight → lighter / vegetarian-leaning meals
- Gain Muscle → chicken / high-protein meals
- Stay Fit → balanced meals
- Workout changes the coach tip + workout description
- Calories are split roughly equally across 3 meals (estimate only)

 Ideas to Upgrade Next
- Calorie calculator from weight / height / age
- Weekly plan (7 days) + shopping list
- Favourites with heart button
- Dark mode

Created by Karthik • Part of #100day100websites
