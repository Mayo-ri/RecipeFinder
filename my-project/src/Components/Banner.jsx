import React from 'react';
import food from '../assets/food.webp';

function Banner() {
  return (
    <div className="flex h-[80vh]">
      
      <div className="w-1/2 flex flex-col justify-center p-12">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">HomeCooked</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Welcome to our Recipe Explorer – your ultimate destination for discovering delicious and easy-to-follow recipes! Whether you're a seasoned chef or a kitchen newbie, our site offers a wide variety of dishes tailored to your taste. Save favorites to cook later, explore by ingredients, and enjoy seamless browsing. Start your culinary journey with us today!
        </p>
      </div>

      
      <div className="w-1/2 flex items-center justify-center">
        <img src={food} alt="Recipe Banner" className="w-[70vh] object-contain" />
      </div>
    </div>
  );
}

export default Banner;
