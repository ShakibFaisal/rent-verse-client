"use client"; 

import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import pic1 from "../images/pic1.avif";
import pic2 from "../images/pic5.jpg";
import pic3 from "../images/pic6.jpg";

const Hero = () => {
  return (
    <Carousel
      autoPlay
      infiniteLoop
      
      showThumbs={false} 
      className="my-8"
    >
      <div>
        <img className="w-screen h-[80vh] object-contain" src={pic1.src} alt="Pic 1" />
      </div>
      <div>
        <img className="w-screen h-[80vh] object-contain " src={pic2.src} alt="Pic 2" />
      </div>
      <div>
        <img className="w-screen h-[80vh] object-contain " src={pic3.src} alt="Pic 3" />
      </div>
    </Carousel>
  );
};

export default Hero;
