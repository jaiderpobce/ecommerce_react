import React, { useState } from "react";
import Heading from "../common/Heading";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./../main.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight} from "@fortawesome/free-solid-svg-icons";
import { products } from "../data/Data";
import { useDispatch } from "react-redux";
import { addToCart, getCartTotal } from "../redux/cartSlice";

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

const Arrival = () => {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };
  const [qty] = useState(1);
  const dispatch = useDispatch();
  const handleAddToCart = (item) => {
    console.log(item);
    let totalPrice = qty * item.price;
    const tempProduct = {
      ...item,
      quantity: qty,
      totalPrice,
    };
    dispatch(addToCart(tempProduct));
    dispatch(getCartTotal());
  };

  return (
    <div className="p-8 overflow-hidden text-center relative bg-gray-50 z-0">
      <Heading
        title="Tortas Creativas"
        description="Explora tu creatividad junto a tu torta preferida"
      />
      <Slider {...settings}>
        {products.slice(2, 8).map((val, key) => (
          <div className="mx-auto max-w-xs relative" key={key}>
            <div className="p-1 hover:bg-purple-200 hover:shadow transition-all duration-300 relative group">
              <div className="icons absolute top-0 right-0 bg-white bg-opacity-75 p-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <FontAwesomeIcon
                  onClick={() => handleAddToCart(val)}
                  icon="shopping-cart"
                  className="text-black text-1xl text-black text-1xl transition-colors duration-300 hover:text-purple-500 cursor-pointer"
                />
              </div>
              <img src={val.img} alt="productimg" className="mx-auto" />
            </div>
            <div className="mt-4">
              <div className="font-semibold uppercase text-sm sm:text-base md:text-lg lg:text-xl">{val.name}</div>
              <div className="text-sm sm:text-base md:text-lg">{val.price}</div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Arrival;


