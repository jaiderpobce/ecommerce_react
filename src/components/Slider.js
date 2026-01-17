import React, { useRef } from 'react'
import { sliderdata } from '../data/Data';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Sliders = () => {
  const sliderRef = useRef()
  const next = () => {
    if (sliderRef.current) {
        sliderRef.current.slickNext();
    }
  };
  const prev = () => {
    if (sliderRef.current) {
        sliderRef.current.slickPrev();
    }
  };
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  }
  return ( 
  <div className="overflow-hidden relative">
      <Slider ref={sliderRef} {...settings}>
    {
      sliderdata.map((val, index) => (
        <div key={index}>
          <img className="w-full" src={val.img} alt="img" ></img>
        </div>
      ))}
      </Slider>


      <FontAwesomeIcon onClick={prev} icon="angle-left" className="bg-black absolute top-64 left-4 p-2 text-white font-bold size-8 hover:bg-purple-500 hover:text-white" /> 
      <FontAwesomeIcon onClick={next} icon="angle-right" className="bg-black absolute top-64 right-4 p-2 text-white font-bold size-8 hover:bg-purple-500 hover:text-white" /> 
    </div>
  )
};

export default Sliders;



