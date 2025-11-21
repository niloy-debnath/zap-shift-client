import React from "react";
import livetracking from "../../assets/live-tracking.png";
import safeDelivery from "../../assets/safe-delivery.png";

const DeliveryCard = () => {
  const cards = [
    {
      title: "Live Parcel Tracking",
      img: livetracking,
      desc: "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    },
    {
      title: "100% Safe Delivery",
      img: safeDelivery,
      desc: "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    },
    {
      title: "24/7 Call Center Support",
      img: safeDelivery,
      desc: "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    },
  ];

  return (
    <div className="max-w-5xl my-25 mx-auto">
      {cards.map((card, index) => {
        return (
          <div
            key={index}
            className="bg-white flex items-center p-10 my-4 rounded-2xl gap-10"
          >
            <div>
              <img src={card.img} alt="" />
            </div>
            <div className="h-40 border-l-2 border-dashed border-gray-400"></div>

            <div className="flex-1">
              <h1 className="font-bold text-xl">{card.title}</h1>
              <p>{card.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DeliveryCard;
