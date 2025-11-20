import React from "react";
import Banner from "./Banner";
import WorkCard from "./WorkCard";
import OurServices from "./OurServices";
import Brands from "./Brands";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <WorkCard></WorkCard>
      <OurServices></OurServices>
      <Brands></Brands>
    </div>
  );
};

export default Home;
