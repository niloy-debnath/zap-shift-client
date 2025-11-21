import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const { userName, review: testimonial, user_photoURL } = review;
  return (
    <div className="bg-white shadow-xl rounded-3xl p-8 max-w-xl mx-auto border">
      {/* Quote Icon */}
      <FaQuoteLeft className="text-teal-300 text-4xl mb-4" />

      {/* Review Text */}
      <p className="text-gray-600 leading-relaxed">{testimonial}</p>

      {/* Dashed Line */}
      <div className="border-b border-dashed border-teal-700 my-6"></div>

      {/* Profile */}
      <div className="flex items-center gap-4">
        {/* Avatar Circle */}
        <div className="w-14 h-14 rounded-full ">
          <img className="rounded-full" src={user_photoURL} alt="" />
        </div>

        {/* Name + Role */}
        <div>
          <h2 className="text-xl font-semibold text-teal-900">{userName}</h2>
          <p className="text-gray-500 text-sm">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
