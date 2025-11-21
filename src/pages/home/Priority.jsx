import React from "react";
import merchant from "../../assets/location-merchant.png";
import merchantbg from "../../assets/be-a-merchant-bg.png";

const Priority = () => {
  return (
    <div className="w-[90%] max-w-5xl mx-auto bg-[#003B3A] rounded-3xl px-8 md:px-16 py-16 text-white my-50 relative">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Section */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold leading-snug">
            Merchant and Customer Satisfaction <br />
            is Our First Priority
          </h1>

          <p className="mt-4 text-gray-200 text-base leading-relaxed">
            We offer the lowest delivery charge with the highest value along
            with 100% safety of your product. Pathao courier delivers your
            parcels in every corner of Bangladesh right on time.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">
            <button className="btn bg-[#D7F56D] text-black font-semibold px-6 rounded-full">
              Become a Merchant
            </button>

            <button className="btn btn-outline border-[#D7F56D] text-[#D7F56D] font-semibold px-6 rounded-full">
              Earn with ZapShift Courier
            </button>
          </div>
        </div>

        {/* Right Section – Illustration */}
        <div className="flex justify-center hidden md:justify-end sm:block">
          <img
            src={merchant}
            alt="Delivery Illustration"
            className="w-72 md:w-96"
          />
        </div>
      </div>
      <div className="absolute -top-0  ">
        <img src={merchantbg} className="" />
      </div>
    </div>
  );
};

export default Priority;
