import React from "react";
import bookingIcon from "../../assets/bookingIcon.png";

const WorkCard = () => {
  return (
    <div className="max-w-5xl mx-auto my-20 w-[90%]">
      <h1 className="text-3xl font-bold my-5">How it Works</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white  p-8">
          <img src={bookingIcon} alt="" />
          <h3 className="font-bold my-2">Booking Pick & Drop</h3>
          <p className="text-[#606060]">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        <div className="rounded-xl bg-white  p-8">
          <img src={bookingIcon} alt="" />
          <h3 className="font-bold my-2">Cash On Delivery</h3>
          <p className="text-[#606060]">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        <div className="rounded-xl bg-white  p-8">
          <img src={bookingIcon} alt="" />
          <h3 className="font-bold my-2">Delivery Hub</h3>
          <p className="text-[#606060]">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        <div className="rounded-xl bg-white p-8">
          <img src={bookingIcon} alt="" />
          <h3 className="font-bold my-2">Booking SME & Corporate</h3>
          <p className="text-[#606060]">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WorkCard;
