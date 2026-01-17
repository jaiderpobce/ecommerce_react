import React from "react";
import { products } from "../data/Data";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Heading from "../common/Heading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart, getCartTotal } from "../redux/cartSlice";

const BestSeller = () => {
  var settings = {
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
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

  const [menuItem, setMenuItem] = useState(products);
  const filterItems = (className) => {
    const newItems = products.filter((item) => item.className === className);
    setMenuItem(newItems);

  
    if (className === "Todo") {
      setMenuItem(products);
      return;
    }
  };

  return (
    <div className="bg-white mt-16 text-center">
      <Heading
        title="Variedades"
        description="Delicias Zahi Artesanal"
      />
      <div className="flex justify-center">
        <button
          type="button"
          className="bg-gray-200 pt-2 pb-2 pl-4 pr-4 mr-2 text-black font-semibold hover:bg-black hover:text-white transition-all duration-300"
          onClick={() => filterItems("Todo")}
        >
          Todo
        </button>
        <button
          type="button"
          className="bg-gray-200 pt-2 pb-2 pl-4 pr-4 mr-2 text-black font-semibold hover:bg-black hover:text-white transition-all duration-300"
          onClick={() => filterItems("1")}
        >
          ChocoZahi
        </button>
        <button
          type="button"
          className="bg-gray-200 pt-2 pb-2 pl-4 pr-4 mr-2 text-black font-semibold hover:bg-black hover:text-white transition-all duration-300"
          onClick={() => filterItems("2")}
        >
          ZahiFrutas
        </button>
        <button
          type="button"
          className="bg-gray-200 pt-2 pb-2 pl-4 pr-4 mr-2 text-black font-semibold hover:bg-black hover:text-white transition-all duration-300"
          onClick={() => filterItems("3")}
        >
          ZahiPromos
        </button>
      </div>
      <div
        className="m-10 overflow-hidden text-center relative grid grid-cols-4 flex-wrap"
        {...settings}
      >
        {menuItem.map((item, index) => (
          <div key={index} className="relative">
            <div className="m-4 relative group">
              <img
                src={item.img}
                title={item.name}
                alt={item.name}
                className="mx-auto h-full w-full hover:shadow-md transition-all duration-300 bg-cover"
              />
              <div className="icons absolute top-0 right-0 transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex flex-wrap flex-col p-2 mr-1 mt-1">
                  <FontAwesomeIcon
                    className="p-2 mb-1 bg-white hover:bg-purple-500 cursor-pointer hover:text-white"
                    title="add to cart"
                    icon="shopping-cart"
                    onClick={() => handleAddToCart(item)} 
                  />
                </div>
              </div>
              <div className="mt-4">
                <div className="font-semibold uppercase">
                  <span className={`inline-block ${window.innerWidth <= 640 ? 'text-xs' : 'text-sm'}`}>{item.name}</span>
                </div>
                <div className="font-semibold uppercase">{item.price}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;



