import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RecipeCard from './RecipeCard';
import RecipeDetailsCard from './RecipeDetailsCard';

function Recipes({ handleAddToWatchList, handleRemoveFromWatchList, watchList }) {
  const [recipes, setRecipes] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const itemsPerPage = 16;
const [selectedRecipe, setSelectedRecipe] = useState(null);
  const handleCardClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseDetails = () => {
    setSelectedRecipe(null);
    console.log(selectedRecipe);
  };


  const handlePrev = () => {
    if (pageNumber > 1) {
      setPageNumber(pageNumber - 1);
    }
  };

  const handleNext = () => {
    if (pageNumber < Math.ceil(recipes.length / itemsPerPage)) {
      setPageNumber(pageNumber + 1);
    }
  };

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?s=');
        setRecipes(Array.isArray(res.data.meals) ? res.data.meals : []);
        console.log("api fetch succesfully!!!");

      } catch (error) {
        console.error('Error fetching recipes:', error.message || error);
      }
    };

    fetchRecipes();
  }, []);

  // Pagination logic
  const startIndex = (pageNumber - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedRecipes = recipes.slice(startIndex, endIndex);

  return (
    <div className="p-20">
      <div className="text-3xl font-bold text-center text-gray-800 mb-8">Recipes</div>

      <div className="flex flex-row flex-wrap justify-around gap-8">
        {Array.isArray(paginatedRecipes) &&
          paginatedRecipes.map((recipe) => (
            recipe && (
              <RecipeCard
                key={recipe.idMeal}
                idMeal={recipe.idMeal}
                obj={recipe}
                poster_path={recipe.strMealThumb}
                name={recipe.strMeal}
                movieObj={recipe}
                handleAddToWatchList={handleAddToWatchList}
                handleRemoveFromWatchList={handleRemoveFromWatchList}
                watchList={watchList}
                handleCardClick={handleCardClick}
              />

            )
          ))}
          <div>{selectedRecipe && (
        <RecipeDetailsCard recipe={selectedRecipe} onClose={handleCloseDetails} />
      )}</div>
       
      </div>

      <div className="flex justify-center mt-8 gap-6">
        <button onClick={handlePrev} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700">Previous</button>
        <button onClick={handleNext} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700">Next</button>
      </div>
      
    </div>
  );
}

export default Recipes;
