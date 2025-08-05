import RecipeDetailsCard from './RecipeDetailsCard';
import React, { useState } from 'react'
function RecipeCard({ idMeal, obj, poster_path, name, handleAddToWatchList, handleRemoveFromWatchList, watchList, handleCardClick
}) {

  // function toggle(mealId) {
  //   if (!obj) return false;
  //   return watchList?.some((item) => item && item.idMeal === mealId);
  // }
//  const toggle = (id) => watchList.some((item) => item.idMeal === id);
const toggle = (idMeal) => {
  return watchList?.some((item) => item?.idMeal === idMeal);
};

  return (
    <div className="my-4 mx-5" onClick={() => handleCardClick(obj)}>
      <div
        className="relative h-[40vh] w-[250px] bg-cover bg-center rounded-xl hover:scale-110 duration-500 transition-transform cursor-pointer"
        style={{ backgroundImage: `url(${poster_path})` }}
      >
        {toggle(idMeal) ? (
          <div
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveFromWatchList(obj);
            }}
            className="absolute top-4 right-4 text-red-500 text-xl"
          >
            &#10084;
          </div>
        ) : (
          <div
            onClick={(e) => {
              e.stopPropagation();
              handleAddToWatchList(obj);
            }}
            className="absolute top-4 right-4 text-white text-xl"
          >
            &#129293;
          </div>
        )}

        <div className="absolute bottom-0 w-full bg-black/60 text-white text-center text-lg p-2 rounded-b-xl shadow-lg shadow-black/40">
          {name}
        </div>
      </div>


    </div>
  );
}

export default RecipeCard;
