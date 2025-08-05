import React from 'react';

export default function RecipeDetailsCard({ recipe,onClose}) {
  if (!recipe) return null;

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== '') {
        ingredients.push(`${ingredient} - ${measure}`);
      }
    }
    return ingredients;
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-white bg-opacity-80 flex justify-center items-start pt-10 z-50 overflow-auto px-4">
      <div className="bg-gray-200 text-green-800 rounded-2xl shadow-2xl max-w-3xl w-full p-6 relative">
        <button
          className="absolute top-4 right-4 text-red-500 text-2xl cursor-pointer font-bold"
          onClick={()=>onClose()}
        >
          ×
        </button>

        <h2 className="text-3xl font-bold mb-4">{recipe.strMeal}</h2>

        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full max-h-80 object-cover rounded-xl mb-4"
        />

        <div className="mb-4">
          <h3 className="text-xl font-semibold mb-2">Instructions</h3>
          <p className="text-gray-800">{recipe.strInstructions}</p>
        </div>

        <div className="mb-4">
          <h3 className="text-xl font-semibold mb-2">Ingredients</h3>
          <ul className="list-disc list-inside text-gray-800">
            {getIngredients().map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-4 mb-4">
          {recipe.strTags && (
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
              #{recipe.strTags}
            </span>
          )}
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
            🌍 {recipe.strArea}
          </span>
        </div>

        {recipe.strYoutube && (
          <div className="mt-4">
            <h3 className="text-xl font-semibold mb-2">Watch Tutorial</h3>
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              ▶️ {recipe.strYoutube}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
