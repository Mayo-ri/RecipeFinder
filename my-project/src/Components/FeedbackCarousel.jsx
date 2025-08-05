import React, { useEffect, useState } from 'react';

const feedbacks = [
    {
        name: "Priya Sharma",
        message:"I absolutely love the way this website is designed! It’s simple, clean, and every recipe I’ve tried has turned out perfect. Cooking feels so much more enjoyable and relaxing now."
    },
    {
        name: "Rohan Mehta",
        message: "The attention to detail here is amazing. Everything from fonts to colors makes you want to stay and explore more recipes. Love how smooth everything feels while browsing!"
    },
    {
        name: "Diya Kapoor",
        message: "Every time I visit this site, I feel inspired to try something new. It's not just recipes, it's motivation. Thanks for creating such a fresh and helpful experience!"
    },
    {
        name: "Aarav Singh",
        message: "The attention to detail here is amazing. Everything from fonts to colors makes you want to stay and explore more recipes. Love how smooth everything feels while browsing!"
    }
];


export default function FeedbackCarousel() {

    return (
  <div className="max-w-7xl mx-auto p-8 mb-10">
    <h2 className="hover:scale-110 transition duration-300 text-4xl font-bold text-center mb-10 flex flex-row justify-center"> ❤️Hear from our customers </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {feedbacks.map((feedback, idx) => (
        <div
          key={idx}
          className="p-8 mb-6 shadow rounded-xl bg-gray-100 transform transition-all duration-200 hover:bg-green-500 hover:text-white hover:scale-105"
        >
          <h3 className="text-2xl font-bold mb-4">{feedback.name}</h3>
          <p className="text-lg leading-relaxed">{feedback.message}</p>
        </div>
      ))}
    </div>
  </div>
);

}   