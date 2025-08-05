import React, { useState } from 'react';
import { collection, addDoc ,getDoc,doc} from "firebase/firestore";
import { auth } from "../firebase";
import db from "../firebase";
import img from "../assets/imgbg.jpeg";

function FeedBack() {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');

  const handleStarClick = (index) => {
    setRating(index + 1);
  };

  const handleSubmit = async () => {
    const user = auth.currentUser;
    let name="";
    if (!user) {
      alert("Please log in to submit feedback.");
      return;
    }

    if (!message.trim()) {
      alert("Please enter a message before submitting.");
      return;
    }

    if (rating === 0) {
      alert("Please select a rating before submitting.");
      return;
    }
    try {
    const userDoc = await getDoc(doc(db, "users", user.uid));
    if (userDoc.exists()) {
      name = userDoc.data().name || '';
    }
  } catch (err) {
    console.error("Error fetching name:", err);
  }

    const feedbackData = {
      userId: user.uid,
      name:user.displayName || "",
      rating,
      message,
      timestamp: new Date()
    };

    try {
      await addDoc(collection(db, "feedback"), feedbackData);
      alert(`Thank you for your feedback!\nRating: ${rating} stars\nMessage: ${message}`);
      setMessage('');
      setRating(0);
    } catch (error) {
      alert("Failed to submit feedback. Please try again.");
    }
  };

  return (
    <div className="text-white py-10 px-4 md:px-20 bg-cover bg-center bg-no-repeatxt-white py-10 px-4 md:px-20 no-repeat" style={{ backgroundImage: `url(${img})` }}>
      <h2 className="text-3xl font-bold text-center mb-4 hover:scale-110 transition duration-300 ">We’d ❤️ to hear from you!</h2>
      <p className="text-center text-lg mb-6">Share your experience with us and help us improve your recipe journey!</p>

      <div className="flex justify-center mb-6">
        {[...Array(5)].map((_, index) => (
          <span
            key={index}
            className={`text-3xl cursor-pointer transition-colors duration-200 ${index < rating ? 'text-yellow-400' : 'text-white'}`}
            onClick={() => handleStarClick(index)}
          >
            ★
          </span>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4">
        <textarea
          rows="5"
          placeholder="Write your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full max-w-xl px-4 py-3 text-black rounded shadow-md resize-none outline-none bg-gray-300"
        ></textarea>

        <button
          onClick={handleSubmit}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded shadow-md transition duration-200"
        >
          Submit Feedback
        </button>
      </div>
    </div>
  );
}

export default FeedBack;
