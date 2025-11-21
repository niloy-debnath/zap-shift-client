import React, { use } from "react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ReviewCard from "./ReviewCard";

const Reviews = ({ reviewsPromise }) => {
  const reviews = use(reviewsPromise);
  console.log(reviews);
  return (
    <div>
      <div className="text-center max-w-5xl mx-auto w-[90%]">
        <h1 className="text-3xl font-bold my-5">
          What our customers are sayings
        </h1>
        <p className="">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio, sit
          veritatis magnam quam debitis voluptate amet maxime molestiae eos ea
          dolorem corporis inventore deserunt, libero neque earum voluptates
          similique consequatur!
        </p>
      </div>
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        loop={true}
        centeredSlides={true}
        slidesPerView={"3"}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 30,
          stretch: "50%",
          depth: 200,
          modifier: 1,
          scale: 0.75,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper max-w-5xl my-15"
      >
        {reviews.map((review) => {
          console.log(review);
          return (
            <SwiperSlide key={review.id}>
              <ReviewCard review={review}></ReviewCard>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default Reviews;
