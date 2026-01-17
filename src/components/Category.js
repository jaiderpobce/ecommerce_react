import React from 'react';
import { category } from '../data/Data';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './../main.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

const Category = () => {
  const NextArrow = (props) => (
    <div {...props} className="slick-arrow next-arrow">
      <FontAwesomeIcon icon={faChevronRight} />
    </div>
  );

  const PrevArrow = (props) => (
    <div {...props} className="slick-arrow prev-arrow">
      <FontAwesomeIcon icon={faChevronLeft} />
    </div>
  );

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <div className="bg-white m-4 md:m-10 text-center overflow-hidden relative">
      <Slider {...settings}>
        {category.map((val, index) => (
          <div key={index}>
            <div className="m-1 md:m-4">
              <div className="bg-purple-50 p-8 md:p-12 hover:bg-white hover:shadow-md transition-all duration-300">
                <img className="mx-auto max-w-full h-auto" src={val.img} alt="img" style={{ maxWidth: '90%' }} />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
  
};

export default Category;

