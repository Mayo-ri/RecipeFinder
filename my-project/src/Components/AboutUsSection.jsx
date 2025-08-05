import React from 'react';
import banner from'../assets/banner.png';

function AboutUsSection() {
  return (
    <div className="flex p-[8rem]">
      <div className="w-1/2 flex items-center justify-center">
              <img src={banner} alt="Recipe Banner" className="max-w-full max-h-full object-contain" />
      </div>

      <div className="bg-white text-gray-800 py-12 px-6 md:px-20 border-t border-gray-200">
        <h2 className="hover:scale-110 transition duration-300 text-4xl font-bold text-center mb-10 flex flex-row justify-center">About Us</h2>

        <p className="max-w-3xl mx-auto text-lg text-center mb-8">
          Welcome to <span className="font-semibold text-green-500">Recipe Explorer</span> – your personal space to discover, save, and cook delicious meals! Whether you're a home chef or just starting out, our platform helps you explore recipes from all over the world and organize your favorites easily.
        </p>

        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <i className="fas fa-envelope text-green-500 text-lg"></i>
            <a href="mailto:your-email@example.com" className="text-gray-700 hover:underline">
              mayuripal30@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <i className="fas fa-phone text-green-500 text-lg"></i>
            <span>+91 98765 43210</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <i className="fab fa-github text-green-500 text-lg"></i>
            <a
              href="https://github.com/Mayo-ri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:underline">
              Mayo-ri
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUsSection;
