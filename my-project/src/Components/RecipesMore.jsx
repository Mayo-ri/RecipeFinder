import React from "react";
import img1 from "../assets/img1_home.jpg";
import img2 from "../assets/img2_home.jpeg";
import img3 from "../assets/img3_home.png";
import img4 from "../assets/img4_home.jpg";
import img5 from "../assets/img5_home.jpg";
import img6 from "../assets/img6_home.jpg";
import { useNavigate } from "react-router";

function RecipeMore() {
  const images = [img1, img2, img3, img4, img5, img6];
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/Recipes");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 mb-16">
        <div className="hover:scale-110 transition duration-300 text-4xl font-bold text-center mb-10 flex flex-row justify-center">
            <h2>Explore More Recipes</h2>
            <span onClick={handleClick} className="ml-5 cursor-pointer hover:scale-110 transition duration-300"><i className="fa-solid fa-arrow-right"></i></span>
        </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, idx) => (
          <div key={idx} onClick={handleClick} className="relative group overflow-hidden rounded-xl shadow-lg cursor-pointer h-72">
       
            <img src={img} alt={`recipe-${idx}`} className="w-full h-full object-cover transition duration-300 group-hover:blur-[2px]"/>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <h3 className="text-white text-3xl font-bold  px-4 py-2 rounded">
                Explore Recipes
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeMore;

