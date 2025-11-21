import React from "react";
import Banner from "./Banner";
import WorkCard from "./WorkCard";
import OurServices from "./OurServices";
import Brands from "./Brands";
import DeliveryCard from "./DeliveryCard";
import Priority from "./Priority";
import Reviews from "./Reviews";

const reviewsPromise = fetch("/public/reviews.json").then((res) => res.json());

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <WorkCard></WorkCard>
      <OurServices></OurServices>
      <Brands></Brands>
      <DeliveryCard></DeliveryCard>
      <Priority></Priority>
      <Reviews reviewsPromise={reviewsPromise}></Reviews>
    </div>
  );
};

export default Home;
